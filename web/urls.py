from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='inicio'),
    # path('panel/', views.panel, name='panel'),
    # path('login/', views.signin, name='signin'),
    # path('validaciones', views.validaciones, name='validaciones')

]
