from django.shortcuts import render, redirect
from django.contrib.auth.models import User
from django.contrib.auth.hashers import make_password
from django.contrib.auth import authenticate, login as auth_login, logout
from django.contrib.auth.decorators import login_required

# -------------------------
# Home View (login required)
# -------------------------
@login_required(login_url='login')
def home(request):
    # Example home page after login
    return render(request, 'index.html', {"user": request.user})


# -------------------------
# Contact View
# -------------------------
def contact(request):
    return render(request, 'contact.html')


# -------------------------
# Registration View
# -------------------------
def register(request):
    if request.method == "POST":
        name = request.POST.get("name").strip()
        email = request.POST.get("email").strip()
        password = request.POST.get("password").strip()
        confirm = request.POST.get("confirm").strip()

        # Check all fields are filled
        if not all([name, email, password, confirm]):
            return render(request, "register.html", {"error": "All fields are required"})

        # Check passwords match
        if password != confirm:
            return render(request, "register.html", {"error": "Passwords do not match"})

        # Check if user already exists
        if User.objects.filter(username=email).exists():
            return render(request, "register.html", {"error": "Email already registered"})

        # Create the user
        User.objects.create(
            username=email,
            email=email,
            first_name=name,
            password=make_password(password)  # hash the password
        )

        return redirect("login")  # redirect to login page

    return render(request, "register.html")


# -------------------------
# Login View
# -------------------------
def login_view(request):
    if request.method == "POST":
        email = request.POST.get("email").strip()
        password = request.POST.get("password").strip()

        # Authenticate user
        user = authenticate(request, username=email, password=password)
        if user:
            auth_login(request, user)
            return redirect("dashboard")  # go to dashboard after login
        else:
            return render(request, "login.html", {"error": "Invalid email or password"})

    return render(request, "login.html")


# -------------------------
# Dashboard View (login required)
# -------------------------
@login_required(login_url='login')
def dashboard(request):
    return render(request, 'dashboard.html', {"user": request.user})


# -------------------------
# Logout View
# -------------------------
def logout_view(request):
    logout(request)
    return redirect("login")
