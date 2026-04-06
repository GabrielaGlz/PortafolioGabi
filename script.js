     window.addEventListener('scroll', () => {
        const star = document.getElementById('scroll-star');
        const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
        
        // Aumento de tamañño segun el scroll
        const newSize = 40 + (scrollPercent * 260);
        star.style.width = `${newSize}px`;
        star.style.height = `${newSize}px`;

        // 2. Cambiar de color según la posición
        if (scrollPercent > 0.5) {
            star.style.color = "#834f81"; // Morado
        } else {
            star.style.color = "#f2cbd0"; // Rosa claro
        }

        // 3. Efecto de rotación opcional para agregar dinamismo 
        const rotation = scrollPercent * 360;
        star.style.transform = `rotate(${rotation}deg)`;
    });