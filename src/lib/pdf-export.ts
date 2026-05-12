import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

export const exportDesignToPdf = async (elementId: string) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  // Add capturing class to hide specific elements if needed
  document.body.classList.add('is-exporting');

  try {
    const canvas = await html2canvas(element, {
      scale: 2, // Higher quality
      useCORS: true,
      backgroundColor: '#050505',
      logging: false,
      allowTaint: true,
      onclone: (clonedDoc) => {
        // You can modify the clone here (e.g., hide buttons)
        const buttons = clonedDoc.querySelectorAll('button');
        buttons.forEach(btn => btn.style.display = 'none');
      }
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'px',
      format: [canvas.width / 2, canvas.height / 2] // Match dimensions
    });

    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width / 2, canvas.height / 2);
    pdf.save('oasys-pay-design.pdf');
  } catch (error) {
    console.error('PDF Export failed:', error);
  } finally {
    document.body.classList.remove('is-exporting');
  }
};
