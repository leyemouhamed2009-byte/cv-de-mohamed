document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const emailValue = emailInput.value;
    
    // Réinitialiser le message d'erreur
    emailError.textContent = '';
    emailInput.style.borderColor = '';
    
    // Vérifier si l'email contient le caractère @
    if (!emailValue.includes('@')) {
        emailError.textContent = 'Votre saisie ne contient pas le caractère @ dans l\'email';
        emailInput.style.borderColor = '#e74c3c';
        return false;
    }
    
    // Si tout est valide, on peut soumettre le formulaire
    alert('Formulaire envoyé avec succès !');
    this.reset();
});