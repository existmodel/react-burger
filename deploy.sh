#!/bin/bash
npm run build
scp -r ./dist/* deploy@ваш-домен.ru:/var/www/myapp/
echo "Готово!"./deploy.sh 