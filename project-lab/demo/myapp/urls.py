from django.urls import path
from . import views
from django.conf import settings
from django.conf.urls.static import static
urlpatterns = [
path('', views.loadingscreen, name='loadingscreen'),
path('login/', views.login, name='login'),
path('home/', views.home, name='home'),
path('chatbot/',views.chatbot, name='chatbot'),
path('register/',views.register, name='register'),
path('universities/',views.universities, name='universities'),
path('galery/',views.galery, name='galery'),
path('pokemon/',views.pokemon, name='pokemon'),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL,
document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL,
document_root=settings.STATIC_ROOT)