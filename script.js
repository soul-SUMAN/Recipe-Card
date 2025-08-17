document.addEventListener('DOMContentLoaded', () => {
    const toggleIngredientsBtn = document.getElementById('toggle-ingredients');
    const toggleInstructionsBtn = document.getElementById('toggle-instructions');
    const ingredientsSection = document.querySelector('.ingredients-section');
    const instructionsSection = document.querySelector('.instructions-section');
    const startCookingBtn = document.getElementById('start-cooking');
    const nextStepBtn = document.getElementById('next-step');
    const instructionSteps = document.querySelectorAll('.instructions-section .step');
    const progressBar = document.querySelector('.progress-bar');

    let currentStepIndex = -1; 

  
    function toggleSection(section, button) {
        if (section.classList.contains('collapsed')) {
            section.classList.remove('collapsed');
            button.textContent = `Hide ${section.querySelector('h2').textContent}`;
        } else {
            section.classList.add('collapsed');
            button.textContent = `Show ${section.querySelector('h2').textContent}`;
        }
    }

 
    toggleIngredientsBtn.addEventListener('click', () => {
        toggleSection(ingredientsSection, toggleIngredientsBtn);
    });

    toggleInstructionsBtn.addEventListener('click', () => {
        toggleSection(instructionsSection, toggleInstructionsBtn);
    });

    ingredientsSection.classList.add('collapsed');
    instructionsSection.classList.add('collapsed');

   
    function updateProgressBar() {
        if (instructionSteps.length === 0) {
            progressBar.style.width = '0%';
            return;
        }
        const progress = (currentStepIndex / (instructionSteps.length - 1)) * 100;
        progressBar.style.width = `${progress}%`;
    }

    
    startCookingBtn.addEventListener('click', () => {
      
        if (instructionsSection.classList.contains('collapsed')) {
            toggleSection(instructionsSection, toggleInstructionsBtn);
        }

       
        instructionSteps.forEach(step => step.classList.remove('highlighted'));

        currentStepIndex = 0; 
        instructionSteps[currentStepIndex].classList.add('highlighted');
        startCookingBtn.disabled = true;
        nextStepBtn.disabled = false;
        updateProgressBar();
    });

    
    nextStepBtn.addEventListener('click', () => {
        
        if (currentStepIndex >= 0 && currentStepIndex < instructionSteps.length) {
            instructionSteps[currentStepIndex].classList.remove('highlighted');
        }

        currentStepIndex++; 

        if (currentStepIndex < instructionSteps.length) {
           
            instructionSteps[currentStepIndex].classList.add('highlighted');
            updateProgressBar();
        } else {
            
            nextStepBtn.disabled = true;
            alert('Congratulations! You have completed all steps. Enjoy your cake! 🎂');
            currentStepIndex = -1; 
            startCookingBtn.disabled = false; 
            progressBar.style.width = '100%'; 
        }
    });
});