from django.db import models
from django.contrib.auth.models import AbstractUser


# Create your models here.


class Usuario(AbstractUser):
    OPCIONES_ESTADO = (
        ('Activo', 'Activo'),
        ('Bloqueado', 'Bloqueado'),
        ('Eliminado', 'Eliminado'),
    )

    # groups = models.ManyToManyField(
    #     'auth.Group',
    #     related_name='usuario_groups',  # Nombre único para el acceso inverso
    #     blank=True,
    #     help_text=('The groups this user belongs to. A user will get all permissions '
    #                'granted to each of their groups.'),
    #     related_query_name='usuario',
    # )

    # user_permissions = models.ManyToManyField(
    #     'auth.Permission',
    #     related_name='usuario_permissions',  # Nombre único para el acceso inverso
    #     blank=True,
    #     help_text='Specific permissions for this user.',
    #     related_query_name='usuario',
    # )

    status = models.CharField(
        max_length=10,
        choices=OPCIONES_ESTADO,
        default='Activo',
        help_text='Estado actual del usuario (Activo, Bloqueado, Eliminado).')

    login_attempts = models.PositiveIntegerField(
        default=0,
        help_text='Número de intentos de login fallidos. Se reinicia al iniciar sesión con éxito.'
    )

    def __str__(self):
        return self.username
