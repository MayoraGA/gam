from django.shortcuts import render, get_object_or_404, redirect
from django.http import HttpResponse, JsonResponse
from django.contrib.auth.models import User
from django.contrib.auth.decorators import login_required
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.forms import UserCreationForm, AuthenticationForm
from .models import Usuario
import json

# Create your views here.


def index(request):
    if request.method == 'POST':
        datos = request.POST
        nombre = datos.get('username')
        clave = datos.get('password')

        try:
            # Buscar usuario
            usuario = Usuario.objects.get(username=nombre)

            # Validacion para verificar el estatu del usuario en el sisitema

            if usuario.status == 'Bloqueado':
                return JsonResponse({'exito': False, 'mensage': 'El usuario: ' + nombre + ' está bloqueado...'})

            if usuario.status == 'Eliminado':
                return JsonResponse({'error': False, 'mensage': 'El usuario: ' + nombre + '  a sido eliminado. Contacte al administrador....'})

            autenticacion = authenticate(
                request, username=usuario, password=clave)

            if autenticacion is not None:
                login(request, autenticacion)
                autenticacion.login_attempts = 0
                autenticacion.save()
                return JsonResponse({'exito': True, 'url': '/panel/'})
            else:
                usuario.login_attempts += 1
                usuario.save()
                if usuario.login_attempts >= 3:
                    usuario.status = 'Bloqueado'
                    usuario.save()
                    return JsonResponse({'exito': False, 'mensage': 'Demasiados intentos. El Usuario ' + usuario + ' bloqueado'})
                else:
                    return JsonResponse({'exito': False, 'mensage': f'Creadenciales incorrectas. Intento {usuario.login_attempts} de 3.'})

        except Usuario.DoesNotExist:
            pantalla = {'exito': False, 'mensage': "Credenciales incorrectas."}
            return JsonResponse(pantalla)

        except Exception as e:
            # Imprime el error para depuración
            print(f"Error inesperado en la vista de login: {e}")
            return JsonResponse({'exito': False, 'mensage': 'Ocurrió un error inesperado en el servidor.'}, status=500)

    return render(request, 'learn/indexs.html')

def panel(request):
    return render(request, 'learn/panel.html')


def signin(request):
    return render(request,'learn/logingam.html')
