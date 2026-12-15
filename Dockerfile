# syntax=docker/dockerfile:1
#
# The API's image for the OVH server, built and shipped by Kamal (config/deploy.yml; _docs/deployment.md).
# Stage 1 compiles everything that needs compilers; stage 2 holds only what runs.

# Python 3.12, the version every lockfile is resolved with. Debian release pinned in the tag.
ARG PYTHON=3.12-slim-trixie

FROM python:${PYTHON} AS build
RUN apt-get update \
 && apt-get install -y --no-install-recommends build-essential pkg-config default-libmysqlclient-dev git \
 && rm -rf /var/lib/apt/lists/*
WORKDIR /src
COPY requirements.txt .
# freetheplatform is private. The read-only token is mounted for this one step and handed to git as a URL
# rewrite through environment variables: nothing is written to a file, so nothing reaches a layer.
RUN --mount=type=secret,id=GITHUB_TOKEN,required=true \
    export GIT_CONFIG_COUNT=1 \
           GIT_CONFIG_KEY_0="url.https://x-access-token:$(cat /run/secrets/GITHUB_TOKEN)@github.com/.insteadOf" \
           GIT_CONFIG_VALUE_0="https://github.com/" \
 && pip wheel --no-cache-dir --wheel-dir /wheels -r requirements.txt

FROM python:${PYTHON}
RUN apt-get update \
 && apt-get install -y --no-install-recommends libmariadb3 \
 && rm -rf /var/lib/apt/lists/* \
 && useradd --uid 1000 --create-home app
COPY --from=build /wheels /wheels
RUN pip install --no-cache-dir --no-index /wheels/* && rm -rf /wheels
WORKDIR /app
COPY --chown=app:app . .
# Settings fail closed without production values. These placeholders exist for this one command and are not
# credentials; DEBUG stays off so the manifest is the one production reads (STORAGES in config/settings.py).
RUN DEBUG=false SECRET_KEY=collectstatic-only STRIPE_SECRET_KEY=sk_test_collectstatic_only \
    STRIPE_WEBHOOK_SECRET=whsec_collectstatic_only SITE_URL=https://collectstatic.invalid \
    python manage.py collectstatic --noinput
# The folder the private-media volume mounts over, owned by `app`, so a new empty volume inherits that.
RUN mkdir -p /app/private-media && chown app:app /app/private-media
USER app
ENV PYTHONUNBUFFERED=1 PYTHONDONTWRITEBYTECODE=1
EXPOSE 8000
ENTRYPOINT ["/bin/sh", "/app/bin/docker-entrypoint"]
CMD ["gunicorn", "--config", "config/gunicorn_conf.py", "config.wsgi:application"]
