from django.urls import path
from . import views

app_name = "web"
urlpatterns = [
    path('', views.index, name='inicio'),
    path('panel/', views.panel, name='panel'),
    path('login/', views.signin, name='login'),
    # path('validaciones', views.validaciones, name='validaciones')

]
