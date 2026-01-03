const signUpButton = document.getElementById('signUp')
        const signInButton = document.getElementById('signIn')
        const loginmain = document.getElementById('loginmain')

        signUpButton.addEventListener('click', () => {
            loginmain.classList.add("right-panel-active");
        });

        signInButton.addEventListener('click', () => {
            loginmain.classList.remove("right-panel-active");
        });
        