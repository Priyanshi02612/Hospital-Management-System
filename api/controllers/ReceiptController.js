const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

const uploadsDir = path.join(__dirname, '..', 'uploads');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.PAYMENT_USER,
    pass: process.env.APP_PASSWORD_PAYMENT,
  },
});

function generateReceiptPDF(data, outputPath) {
  const doc = new PDFDocument({ margin: 50 });

  // Pipe the PDF into a writable stream
  doc.pipe(fs.createWriteStream(outputPath));

  // Title
  doc
    .fontSize(30)
    .font('Times-Roman')
    .fillColor('#003366')
    .text('Receipt of Your Appointment', 50, 50, { align: 'center' });
  doc.moveDown();

  doc
    .fontSize(12)
    .font('Times-Roman')
    .fillColor('#000000')
    .text(`Date: ${new Date().toLocaleDateString()}`);
  doc.moveDown();

  // Patient Info Section
  doc
    .fontSize(15)
    .font('Times-Roman')
    .fillColor('#003366')
    .text('Patient Details', { align: 'right' });
  doc.moveDown();

  doc
    .fontSize(12)
    .font('Times-Roman')
    .fillColor('#000000')
    .text(`${data.firstname} ${data.lastname}`, { align: 'right' })
    .text(`${data.email}`, { align: 'right' })
    .text(`+91 ${data.phone}`, { align: 'right' });

  doc.moveDown(2);

  // Appointment Details
  doc
    .fontSize(15)
    .font('Times-Roman')
    .fillColor('#003366')
    .text('Appointment Information');
  doc.moveDown();

  doc
    .fontSize(12)
    .font('Times-Roman')
    .fillColor('#000000')
    .text(`Doctor: Dr. ${data.doctor.firstname}`)
    .text(`Specialty: ${data.department}`)
    .text(
      `Appointment Date: ${new Date(data.appointmentDate).toLocaleDateString(
        'en-GB'
      )}`
    )
    .moveDown(2);

  // Payment Details Section
  doc
    .fontSize(15)
    .font('Times-Roman')
    .fillColor('#003366')
    .text('Payment Summary');
  doc.moveDown();

  // Table Header
  const tableTop = doc.y;
  const tableWidth = 400;
  const rowHeight = 20;
  const columnWidth = tableWidth / 2;

  doc
    .fontSize(12)
    .font('Times-Roman')
    .fillColor('#000000')
    .text('Description', 50, tableTop)
    .text('Amount', 50 + columnWidth, tableTop);
  doc.moveDown();

  // Draw Table Lines
  doc
    .strokeColor('#000000')
    .lineWidth(1)
    .moveTo(50, tableTop + rowHeight)
    .lineTo(50 + tableWidth, tableTop + rowHeight)
    .stroke();

  // Table Data
  const paymentDetails = [
    { description: 'Consultation Fee', amount: `Rs.${data.consultation}` },
    { description: 'Service Charge', amount: 'Rs.100' },
  ];

  paymentDetails.forEach((item, index) => {
    doc
      .fontSize(12)
      .font('Times-Roman')
      .fillColor('#000000')
      .text(
        item.description,
        50,
        tableTop + rowHeight + (index + 1) * rowHeight
      )
      .text(
        item.amount,
        50 + columnWidth,
        tableTop + rowHeight + (index + 1) * rowHeight
      );
  });

  // Draw Line
  doc
    .moveTo(50, tableTop + rowHeight + (paymentDetails.length + 1) * rowHeight)
    .lineTo(
      50 + tableWidth,
      tableTop + rowHeight + (paymentDetails.length + 1) * rowHeight
    )
    .stroke();
  doc.moveDown();

  doc
    .fontSize(12)
    .font('Times-Roman')
    .fillColor('#000000')
    .text('Total Amount', 50, tableTop + rowHeight + 4 * rowHeight)
    .text(
      `Rs. ${data.consultation + 100}`,
      50 + columnWidth,
      tableTop + rowHeight + 4 * rowHeight
    );

  // Draw Table Footer Line
  doc
    .moveTo(50, tableTop + rowHeight + (paymentDetails.length + 1) * rowHeight)
    .lineTo(
      50 + tableWidth,
      tableTop + rowHeight + (paymentDetails.length + 1) * rowHeight
    )
    .stroke();

  doc.moveDown();

  // Footer
  const footerText =
    'Thank you for your appointment. Please contact us if you have any questions.';

  doc
    .fontSize(10)
    .font('Helvetica-Oblique')
    .fillColor('#555555')
    .text(footerText, 40, doc.y + 20, {
      align: 'center',
    });

  // Stamp Image
  const stampPath = path.join(__dirname, '..', 'zeecare_stamp.png');
  const stampWidth = 80;
  const stampHeight = 80;

  doc.image(
    stampPath,
    doc.options.margin,
    doc.page.height - doc.options.margin - stampHeight - 40,
    { width: stampWidth, height: stampHeight }
  );
  doc.moveDown();

  // Text Below the Stamp
  const stampText = 'Zee Care Medico';
  doc
    .fontSize(12)
    .font('Times-Roman')
    .fillColor('#000000')
    .text(
      stampText,
      doc.options.margin,
      doc.page.height - doc.options.margin - stampHeight + 40,
      { align: 'left' }
    );

  // Finalize PDF
  doc.end();
}

class ReceiptController {
  async generateReceipt(req, res) {
    try {
      if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir);
      }

      const pdfPath = path.join(uploadsDir, `receipt_${Date.now()}.pdf`);

      await generateReceiptPDF(req.body, pdfPath);

      // Send email with attachment
      await transporter.sendMail({
        from: process.env.PAYMENT_USER,
        to: req.body.email,
        subject: 'Payment Receipt for Your Recent Appointment',
        text: 'Please find attached the receipt for your recent appointment.',
        attachments: [
          {
            filename: path.basename(pdfPath),
            path: pdfPath,
          },
        ],
      });

      res.status(200).send('Receipt generated and email sent successfully.');
    } catch (error) {
      console.error('Error generating or sending mail:', error);
      res.status(500).send('Error generating or sending mail');
    }
  }
}

module.exports = new ReceiptController();
