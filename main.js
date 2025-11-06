// script.js
// Inicializar jsPDF
const { jsPDF } = window.jspdf;

// Elementos del DOM
const backBtn = document.getElementById('backBtn');
const downloadBtn = document.getElementById('downloadBtn');

// Datos para el PDF
const characterData = {
    name: "Yukari Hayasaka",
    anime: "Paradise Kiss",
    description: "Estudiante modelo que descubre su pasión por el diseño de modas cuando conoce al grupo Paradise Kiss.",
    tags: ["Moda", "Romance", "Diseño"],
    popularity: 95
};

// Función para generar y descargar PDF
function generatePDF() {
    // Crear instancia de jsPDF
    const pdf = new jsPDF();
    
    // Configuración de colores
    const primaryColor = [255, 158, 187]; // Rosa
    const secondaryColor = [214, 194, 255]; // Lavanda
    
    // Título
    pdf.setFontSize(24);
    pdf.setTextColor(...primaryColor);
    pdf.text("Guía de Personaje Shoujo", 20, 30);
    
    // Línea decorativa
    pdf.setDrawColor(...primaryColor);
    pdf.line(20, 35, 190, 35);
    
    // Información del personaje
    pdf.setFontSize(18);
    pdf.setTextColor(50, 50, 50);
    pdf.text(`Personaje: ${characterData.name}`, 20, 55);
    
    pdf.setFontSize(14);
    pdf.text(`Anime: ${characterData.anime}`, 20, 70);
    pdf.text(`Popularidad: ${characterData.popularity}/100`, 20, 85);
    
    // Descripción
    pdf.text("Descripción:", 20, 105);
    pdf.setFontSize(12);
    const descriptionLines = pdf.splitTextToSize(characterData.description, 170);
    pdf.text(descriptionLines, 20, 115);
    
    // Etiquetas
    pdf.setFontSize(14);
    pdf.text("Etiquetas:", 20, 145);
    pdf.setFontSize(12);
    
    let tagX = 20;
    characterData.tags.forEach(tag => {
        const tagWidth = pdf.getTextWidth(tag) + 10;
        if (tagX + tagWidth > 190) {
            tagX = 20;
            pdf.setY(pdf.getY() + 10);
        }
        
        // Fondo para etiqueta
        pdf.setFillColor(...secondaryColor);
        pdf.roundedRect(tagX, pdf.getY(), tagWidth, 8, 4, 4, 'F');
        
        // Texto de etiqueta
        pdf.setTextColor(255, 255, 255);
        pdf.text(tag, tagX + 5, pdf.getY() + 5.5);
        
        tagX += tagWidth + 5;
    });
    
    // Pie de página
    pdf.setY(270);
    pdf.setFontSize(10);
    pdf.setTextColor(150, 150, 150);
    pdf.text("Generado desde Shoujo Paradise - Tu fuente de anime shoujo", 20, 280);
    
    // Guardar PDF
    pdf.save(`Guia_${characterData.name.replace(/\s+/g, '_')}.pdf`);
    
    // Mostrar mensaje de éxito
    showSuccessMessage();
}

// Función para mostrar mensaje de éxito
function showSuccessMessage() {
    // Crear elemento de mensaje
    const message = document.createElement('div');
    message.textContent = '✅ PDF descargado exitosamente';
    message.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--mint);
        color: var(--text-dark);
        padding: 12px 20px;
        border-radius: 10px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        z-index: 1000;
        font-weight: 600;
        animation: slideIn 0.3s ease-out;
    `;
    
    document.body.appendChild(message);
    
    // Remover mensaje después de 3 segundos
    setTimeout(() => {
        message.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            document.body.removeChild(message);
        }, 300);
    }, 3000);
}

// Función para volver atrás
function goBack() {
    // Agregar animación de salida
    const card = document.querySelector('.confirmation-card');
    card.style.animation = 'fadeOut 0.5s ease-in forwards';
    
    // Simular navegación hacia atrás después de la animación
    setTimeout(() => {
        // En un caso real, esto sería window.history.back() o navegación a otra página
        alert('Volviendo al catálogo de personajes...');
        // Para este ejemplo, recargamos la página
        window.location.href = 'index.html'; // Cambiar por la URL real
    }, 500);
}

// Agregar estilos para animaciones de mensajes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; transform: translateY(0); }
        to { opacity: 0; transform: translateY(20px); }
    }
`;
document.head.appendChild(style);

// Event Listeners
downloadBtn.addEventListener('click', generatePDF);
backBtn.addEventListener('click', goBack);

// Efectos adicionales para los botones
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('mousedown', function() {
        this.style.transform = 'scale(0.98)';
    });
    
    button.addEventListener('mouseup', function() {
        this.style.transform = '';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    console.log('Ventana de confirmación cargada - Shoujo Paradise');
});