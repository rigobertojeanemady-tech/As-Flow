# As-Flow — Todo App

Une application complète de gestion de tâches (CRUD) moderne et réactive, propulsée par **Django REST Framework** pour le backend et **Next.js** stylisé avec **Tailwind CSS** et **DaisyUI** pour le frontend.

---

## Fonctionnalités

- **Création de tâches** : Ajout rapide de nouvelles tâches.
- **Affichage & Filtrage** : Visualisation claire des tâches en cours et terminées.
- **Modification** : Mise à jour du titre, de la description ou du statut d'une tâche.
- **Suppression** : Suppression instantanée des tâches obsolètes.
- **Interface moderne** : Design responsive et épuré grâce à DaisyUI et Lucide Icons.

---

## Technologies utilisées

### Backend
- **Python**
- **Django**
- **Django REST Framework (DRF)**
- **SQLite / PostgreSQL** *(à adapter selon votre base de données)*

### Frontend
- **Next.js** (React)
- **Tailwind CSS**
- **DaisyUI**
- **Lucide React** (icônes)

---

## Installation et démarrage

### 1. Cloner le dépôt
```bash
git clone https://github.com/rigobertojeanemady-tech/As-Flow.git
cd As-Flow
```

### 2. Configuration du Backend (Django)
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Sur Windows : venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
*L'API sera accessible sur `http://127.0.0`.*

### 3. Configuration du Frontend (Next.js)
Ouvrez un nouveau terminal :
```bash
cd frontend
npm install
npm run dev
```
*L'application sera accessible sur `http://localhost:3000`.*

---

## Structure du projet

```text
As-Flow/
├── backend/          # Projet Django & API REST
├── frontend/         # Application Next.js (Tailwind + DaisyUI)
└── README.md         # Documentation du projet
```

---

## Auteur

- **Rigoberto Jean Emady** — [@rigobertojeanemady-tech](https://github.com/rigobertojeanemady-tech)

---

## Soutenir le projet

Si ce projet vous a aidé ou vous plaît, n'hésitez pas à lui laisser une **étoile (⭐)** sur GitHub ! Cela soutient énormément mon travail.

