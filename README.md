# JK.site

Сайт-визитка веб-разработчика.

HTML, CSS, JavaScript, PHP.

Адаптивный дизайн и форма обратной связи.

## Деплой

После коммита в `main` GitHub Actions загружает файлы сайта через SFTP в FASTPANEL. Workflow использует окружение `production` и переменную репозитория `DEPLOY_ENABLED=true`.

В окружении настройте переменные `DEPLOY_HOST`, `DEPLOY_PORT` (по умолчанию `2222`), `DEPLOY_USER=jksite`, `DEPLOY_PATH=.` и секреты `DEPLOY_SSH_PASSWORD`, `DEPLOY_KNOWN_HOSTS`. Точка указывает на каталог, в котором открывается SFTP-сеанс.
