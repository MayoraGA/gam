#!/usr/bin/env bash
set -o errexit

# python -m venv venv

# source venv/Scripts/activate

# pip install -r requirements.txt

# pip install python_ldap-3.4.4-cp311-cp311-win_amd64.whl 

# pip freeze 

django-admin startproject configuracion .

django-admin startapp web

# python manage.py collectstatic --no-input


python manage.py migrate

python manage.py createsuperuser

python manage.py runserver