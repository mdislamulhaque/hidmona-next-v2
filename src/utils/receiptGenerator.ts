import jsPDF from 'jspdf';
import { Transaction, TransferState, UserProfile } from '../types';

export interface ReceiptDetails {
  trackingNumber: string;
  date: string;
  senderName: string;
  recipientName: string;
  recipientPhone: string;
  sendAmount: string;
  receiveAmount: string;
  deliveryMethod: string;
  exchangeRate: string;
  fee: string;
  totalPaid: string;
  paymentMethod: string;
  purpose: string;
  status: string;
}

export const getReceiptDetails = (
  source: Transaction | { transferState: TransferState; user?: UserProfile | null; latestTx?: Transaction | null }
): ReceiptDetails => {
  if ('trackingNumber' in source) {
    const tx = source as Transaction;
    return {
      trackingNumber: tx.trackingNumber || 'HID-' + Math.floor(10000000 + Math.random() * 90000000),
      date: tx.date || new Date().toLocaleString(),
      senderName: tx.senderName || 'Amanuel Tesfay',
      recipientName: tx.recipientName || 'Recipient',
      recipientPhone: tx.recipientPhone || 'N/A',
      sendAmount: `${tx.sendAmount.toFixed(2)} ${tx.sendCurrency}`,
      receiveAmount: `${tx.receiveAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${tx.receiveCurrency}`,
      deliveryMethod: tx.deliveryMethod || 'Bank Transfer',
      exchangeRate: `1 ${tx.sendCurrency} = ${tx.exchangeRate} ${tx.receiveCurrency}`,
      fee: tx.fee === 0 ? '0.00 USD (FREE)' : `${tx.fee.toFixed(2)} ${tx.sendCurrency}`,
      totalPaid: `${tx.totalPaid ? tx.totalPaid.toFixed(2) : tx.sendAmount.toFixed(2)} ${tx.sendCurrency}`,
      paymentMethod: tx.paymentMethod || 'Debit/Credit Card',
      purpose: tx.purpose || 'Family Support',
      status: tx.status || 'Completed',
    };
  } else {
    const { transferState, user, latestTx } = source;
    return {
      trackingNumber: latestTx?.trackingNumber || 'HID-' + Math.floor(10000000 + Math.random() * 90000000),
      date: latestTx?.date || new Date().toLocaleString(),
      senderName: user?.fullName || 'Amanuel Tesfay',
      recipientName: latestTx?.recipientName || 'Recipient',
      recipientPhone: latestTx?.recipientPhone || '+251 91 123 4567',
      sendAmount: `${transferState.sendAmount.toFixed(2)} ${transferState.sendCurrency}`,
      receiveAmount: `${transferState.netReceiving.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${transferState.receiveCurrency}`,
      deliveryMethod: transferState.deliveryMethod,
      exchangeRate: `1 ${transferState.sendCurrency} = ${transferState.exchangeRate} ${transferState.receiveCurrency}`,
      fee: transferState.fee === 0 ? '0.00 USD (FREE)' : `${transferState.fee.toFixed(2)} ${transferState.sendCurrency}`,
      totalPaid: `${transferState.totalSending.toFixed(2)} ${transferState.sendCurrency}`,
      paymentMethod: transferState.cardNumber ? `Card (ending in ${transferState.cardNumber.slice(-4)})` : 'Debit Card',
      purpose: transferState.purpose || 'Family Support',
      status: 'Completed',
    };
  }
};

/**
 * Downloads a high-quality PDF receipt using jsPDF
 */
export const downloadReceiptPDF = (details: ReceiptDetails): boolean => {
  try {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const primaryRed = [229, 57, 53]; // #E53935
    const darkSlate = [15, 23, 42]; // #0F172A
    const lightBg = [248, 250, 252]; // #F8FAFC
    const textGray = [100, 116, 139]; // #64748B

    // Top Brand Header Banner
    doc.setFillColor(darkSlate[0], darkSlate[1], darkSlate[2]);
    doc.rect(0, 0, 210, 32, 'F');

    // Red Accent Line
    doc.setFillColor(primaryRed[0], primaryRed[1], primaryRed[2]);
    doc.rect(0, 32, 210, 2, 'F');

    // Logo Icon Box
    doc.setFillColor(primaryRed[0], primaryRed[1], primaryRed[2]);
    doc.roundedRect(15, 7, 18, 18, 3, 3, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text('H', 21, 19.5);

    // Header Title
    doc.setFontSize(18);
    doc.text('Hidmona Money Transfer', 38, 15);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(203, 213, 225);
    doc.text('OFFICIAL PAYMENT & TRANSFER RECEIPT', 38, 22);

    // Date & Tracking Section Box
    doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
    doc.setDrawColor(226, 232, 240);
    doc.roundedRect(15, 42, 180, 22, 3, 3, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(textGray[0], textGray[1], textGray[2]);
    doc.text('TRACKING NUMBER (MTCN)', 20, 49);
    doc.text('DATE & TIME', 120, 49);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(primaryRed[0], primaryRed[1], primaryRed[2]);
    doc.text(details.trackingNumber, 20, 57);

    doc.setFontSize(11);
    doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
    doc.text(details.date, 120, 57);

    // Verified Status Badge Box
    doc.setFillColor(220, 252, 231); // Light Emerald
    doc.setDrawColor(187, 247, 208);
    doc.roundedRect(15, 68, 180, 12, 2, 2, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(22, 101, 52);
    doc.text('STATUS: VERIFIED & COMPLETED (FUNDS DISPATCHED)', 20, 75.5);

    // Summary Section Header
    doc.setFontSize(12);
    doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
    doc.text('Transfer Summary', 15, 90);

    // Financial Overview Box
    doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
    doc.roundedRect(15, 94, 180, 32, 3, 3, 'FD');

    // Amount Sent
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(textGray[0], textGray[1], textGray[2]);
    doc.text('Amount Sent:', 20, 102);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
    doc.text(details.sendAmount, 20, 110);

    // Recipient Receives
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(textGray[0], textGray[1], textGray[2]);
    doc.text('Recipient Receives:', 110, 102);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(22, 163, 74); // Emerald green
    doc.text(details.receiveAmount, 110, 110);

    // Exchange Rate & Fee
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(textGray[0], textGray[1], textGray[2]);
    doc.text(`Exchange Rate: ${details.exchangeRate}  |  Transfer Fee: ${details.fee}`, 20, 120);

    // Details Table Header
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
    doc.text('Transaction Details', 15, 136);

    // Table Data List
    const tableRows = [
      ['Sender Name', details.senderName],
      ['Recipient Name', details.recipientName],
      ['Recipient Contact', details.recipientPhone],
      ['Delivery Method', details.deliveryMethod],
      ['Payment Method', details.paymentMethod],
      ['Purpose of Transfer', details.purpose],
      ['Total Amount Paid', details.totalPaid],
    ];

    let currentY = 142;
    tableRows.forEach(([label, value], index) => {
      // Row Background alternating
      if (index % 2 === 0) {
        doc.setFillColor(248, 250, 252);
        doc.rect(15, currentY, 180, 10, 'F');
      } else {
        doc.setFillColor(255, 255, 255);
        doc.rect(15, currentY, 180, 10, 'F');
      }

      // Border line bottom
      doc.setDrawColor(241, 245, 249);
      doc.line(15, currentY + 10, 195, currentY + 10);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.5);
      doc.setTextColor(textGray[0], textGray[1], textGray[2]);
      doc.text(label, 20, currentY + 6.5);

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(darkSlate[0], darkSlate[1], darkSlate[2]);
      doc.text(value, 100, currentY + 6.5);

      currentY += 10;
    });

    // Security Disclaimer Note
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.5);
    doc.setTextColor(textGray[0], textGray[1], textGray[2]);
    doc.text(
      'Note: This is an electronically generated official receipt. Keep this tracking number confidential.',
      15,
      currentY + 12
    );

    // Footer Divider
    doc.setDrawColor(226, 232, 240);
    doc.line(15, 265, 195, 265);

    // Footer Text
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(textGray[0], textGray[1], textGray[2]);
    doc.text('Hidmona Financial Services AG • Kungsgatan 42, Stockholm, Sweden', 105, 272, { align: 'center' });
    doc.text('Licensed & Regulated Global Money Transmitter • 256-Bit SSL Encrypted', 105, 277, { align: 'center' });
    doc.text('Support: support@hidmona.com | +46 8 123 4567', 105, 282, { align: 'center' });

    // Save File
    doc.save(`Hidmona_Receipt_${details.trackingNumber}.pdf`);
    return true;
  } catch (err) {
    console.error('Error generating PDF:', err);
    return false;
  }
};

/**
 * Triggers a clean print dialog specifically for the receipt
 */
export const printReceipt = (details: ReceiptDetails): void => {
  try {
    // 1. Check if print style exists, or create it
    let styleEl = document.getElementById('hidmona-print-style') as HTMLStyleElement;
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'hidmona-print-style';
      styleEl.innerHTML = `
        @media print {
          body > * {
            display: none !important;
          }
          #hidmona-printable-receipt {
            display: block !important;
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 24px !important;
            background: #ffffff !important;
            color: #0F172A !important;
            z-index: 999999 !important;
          }
        }
        #hidmona-printable-receipt {
          display: none;
        }
      `;
      document.head.appendChild(styleEl);
    }

    // 2. Remove any existing print container
    const existing = document.getElementById('hidmona-printable-receipt');
    if (existing) {
      existing.remove();
    }

    // 3. Create printable receipt DOM element
    const printContainer = document.createElement('div');
    printContainer.id = 'hidmona-printable-receipt';
    printContainer.innerHTML = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0F172A; max-width: 800px; margin: 0 auto;">
        <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 3px solid #E53935; padding-bottom: 16px; margin-bottom: 24px;">
          <div style="display: flex; align-items: center; gap: 12px;">
            <div style="width: 44px; height: 44px; background: #E53935; color: white; font-weight: 900; font-size: 24px; display: flex; align-items: center; justify-content: center; border-radius: 10px;">H</div>
            <div>
              <h1 style="font-size: 22px; font-weight: 800; margin: 0; color: #0F172A;">Hidmona Money Transfer</h1>
              <p style="font-size: 12px; color: #64748B; margin: 2px 0 0 0;">Official Payment & Transfer Receipt</p>
            </div>
          </div>
          <div style="text-align: right;">
            <span style="display: inline-block; padding: 4px 12px; background: #DCFCE7; color: #166534; font-weight: 700; font-size: 12px; border-radius: 6px;">COMPLETED</span>
          </div>
        </div>

        <div style="background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 18px; margin-bottom: 24px; display: flex; justify-content: space-between;">
          <div>
            <div style="font-size: 11px; font-weight: 700; color: #64748B; text-transform: uppercase;">Tracking Number (MTCN)</div>
            <div style="font-size: 20px; font-weight: 800; color: #E53935; font-family: monospace; margin-top: 4px;">${details.trackingNumber}</div>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 11px; font-weight: 700; color: #64748B; text-transform: uppercase;">Date & Time</div>
            <div style="font-size: 14px; font-weight: 700; color: #0F172A; margin-top: 4px;">${details.date}</div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 18px; margin-bottom: 24px;">
          <div>
            <div style="font-size: 11px; font-weight: 700; color: #64748B; text-transform: uppercase;">Amount Sent</div>
            <div style="font-size: 18px; font-weight: 800; color: #0F172A; margin-top: 2px;">${details.sendAmount}</div>
          </div>
          <div>
            <div style="font-size: 11px; font-weight: 700; color: #64748B; text-transform: uppercase;">Recipient Receives</div>
            <div style="font-size: 20px; font-weight: 800; color: #16A34A; margin-top: 2px;">${details.receiveAmount}</div>
          </div>
        </div>

        <table style="width: 100%; border-collapse: collapse; margin-bottom: 28px;">
          <tbody>
            <tr style="border-bottom: 1px solid #F1F5F9;"><td style="padding: 10px; color: #64748B; font-weight: 500; width: 40%;">Sender Name</td><td style="padding: 10px; color: #0F172A; font-weight: 700;">${details.senderName}</td></tr>
            <tr style="border-bottom: 1px solid #F1F5F9; background: #F8FAFC;"><td style="padding: 10px; color: #64748B; font-weight: 500;">Recipient Name</td><td style="padding: 10px; color: #0F172A; font-weight: 700;">${details.recipientName}</td></tr>
            <tr style="border-bottom: 1px solid #F1F5F9;"><td style="padding: 10px; color: #64748B; font-weight: 500;">Recipient Contact</td><td style="padding: 10px; color: #0F172A; font-weight: 700;">${details.recipientPhone}</td></tr>
            <tr style="border-bottom: 1px solid #F1F5F9; background: #F8FAFC;"><td style="padding: 10px; color: #64748B; font-weight: 500;">Delivery Method</td><td style="padding: 10px; color: #0F172A; font-weight: 700;">${details.deliveryMethod}</td></tr>
            <tr style="border-bottom: 1px solid #F1F5F9;"><td style="padding: 10px; color: #64748B; font-weight: 500;">Exchange Rate</td><td style="padding: 10px; color: #0F172A; font-weight: 700;">${details.exchangeRate}</td></tr>
            <tr style="border-bottom: 1px solid #F1F5F9; background: #F8FAFC;"><td style="padding: 10px; color: #64748B; font-weight: 500;">Transfer Fee</td><td style="padding: 10px; color: #0F172A; font-weight: 700;">${details.fee}</td></tr>
            <tr style="border-bottom: 1px solid #F1F5F9;"><td style="padding: 10px; color: #64748B; font-weight: 500;">Payment Method</td><td style="padding: 10px; color: #0F172A; font-weight: 700;">${details.paymentMethod}</td></tr>
            <tr style="border-bottom: 1px solid #F1F5F9; background: #F8FAFC;"><td style="padding: 10px; color: #64748B; font-weight: 500;">Purpose of Transfer</td><td style="padding: 10px; color: #0F172A; font-weight: 700;">${details.purpose}</td></tr>
            <tr style="border-bottom: 1px solid #F1F5F9;"><td style="padding: 10px; color: #64748B; font-weight: 500;">Total Paid</td><td style="padding: 10px; color: #E53935; font-weight: 800;">${details.totalPaid}</td></tr>
          </tbody>
        </table>

        <div style="border-top: 1px solid #E2E8F0; padding-top: 16px; text-align: center; font-size: 11px; color: #64748B;">
          <p style="margin: 0 0 4px 0;">Hidmona Financial Services AG • Kungsgatan 42, Stockholm, Sweden</p>
          <p style="margin: 0;">Licensed & Regulated Global Money Transmitter • 256-Bit SSL Encrypted</p>
        </div>
      </div>
    `;

    document.body.appendChild(printContainer);

    // 4. Trigger print
    window.print();

    // 5. Clean up element after short delay
    setTimeout(() => {
      if (printContainer.parentNode) {
        printContainer.parentNode.removeChild(printContainer);
      }
    }, 1000);
  } catch (err) {
    console.warn('Direct print failed, triggering PDF download fallback:', err);
    // Fallback if window.print is blocked or fails in sandbox
    downloadReceiptPDF(details);
  }
};
