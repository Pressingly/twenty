#!/bin/sh
set -e

step_start() { echo "==> START $1"; }
step_done() { echo "==> DONE"; }

# Wait for PostgreSQL to be ready (timeout after 60s)
step_start "Waiting for PostgreSQL"
TRIES=0
until su-exec postgres pg_isready -h localhost > /dev/null 2>&1; do
  TRIES=$((TRIES + 1))
  if [ "$TRIES" -ge 120 ]; then
    echo "ERROR: PostgreSQL did not become ready within 60s"
    exit 1
  fi
  sleep 0.5
done
step_done

# Create role if it doesn't exist
su-exec postgres psql -h localhost -tc \
  "SELECT 1 FROM pg_roles WHERE rolname='twenty'" | grep -q 1 \
  || su-exec postgres psql -h localhost -c "CREATE ROLE twenty WITH LOGIN PASSWORD 'twenty' SUPERUSER"

# Create database if it doesn't exist
su-exec postgres psql -h localhost -tc \
  "SELECT 1 FROM pg_database WHERE datname='default'" | grep -q 1 \
  || su-exec postgres createdb -h localhost -O twenty default

# Run Twenty database setup and migrations
cd /app/packages/twenty-server

step_start "Running ClickHouse migrations"
TRIES=0
until curl -sf http://localhost:8123/ping > /dev/null 2>&1 || [ "$TRIES" -ge 120 ]; do
  TRIES=$((TRIES + 1))
  sleep 0.5
done
if ! yarn clickhouse:migrate:prod; then
  echo "Warning: ClickHouse migrations failed, but continuing startup..."
fi
step_done

# When PG_DATABASE_URL is set (external postgres mode) target it directly;
# otherwise fall back to the embedded postgres + default db.
# Wrapped in a function (not a string) so the URL stays one argument and
# can't be word-split if it ever contains spaces or shell metacharacters.
psql_target() {
  if [ -n "$PG_DATABASE_URL" ]; then
    psql "$PG_DATABASE_URL" "$@"
  else
    PGPASSWORD=twenty psql -h localhost -U twenty -d default "$@"
  fi
}

has_schema=$(psql_target -tAc \
  "SELECT EXISTS (SELECT 1 FROM information_schema.schemata WHERE schema_name = 'core')")

if [ "$has_schema" = "f" ]; then
  step_start "Running initial database setup and migrations"
  yarn database:init:prod
  step_done
fi

step_start "Flushing cache"
if ! yarn command:prod cache:flush --namespace engine:workspace,engine:core-entity; then
  echo "Warning: Failed to flush cache before upgrade, but continuing startup..."
fi
step_done

step_start "Running upgrade"
if ! yarn command:prod upgrade --disable-database-pause; then
  echo "Warning: Upgrade completed with errors. Some workspaces may not be fully migrated. Check logs for details."
fi
step_done

step_start "Flushing cache"
if ! yarn command:prod cache:flush --namespace engine:workspace,engine:core-entity; then
  echo "Warning: Failed to flush cache after upgrade, but continuing startup..."
fi
step_done

# Only seed on first boot — check if the dev workspace already exists.
# UUID is SEED_APPLE_WORKSPACE_ID from
# packages/twenty-server/src/engine/workspace-manager/dev-seeder/core/constants/seeder-workspaces.constant.ts
# (the constant file repurposes this slot for SMB deployments via SMB_NAME
# but keeps the same UUID, so the existence check is correct in both modes).
has_workspace=$(psql_target -tAc \
  "SELECT EXISTS (SELECT 1 FROM core.workspace WHERE id = '20202020-1c25-4d02-bf25-6aeccf7ea419')")

if [ "$has_workspace" = "f" ]; then
  step_start "Seeding workspace data"
  yarn command:prod workspace:seed:dev --light || true
  step_done
fi

echo "==> START Database ready"
echo "==> DONE"
