export interface PrintData {
  restaurantName: string;
  address: string;
  phone: string;
  orderNumber: string;
  date: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
    total: number;
  }>;
  subtotal: number;
  gst: number;
  grandTotal: number;
}

export class ThermalPrinter {
  private device: BluetoothDevice | null = null;
  private characteristic: BluetoothRemoteGATTCharacteristic | null = null;

  async connect(): Promise<boolean> {
    try {
      // Request Bluetooth device
      this.device = await navigator.bluetooth.requestDevice({
        filters: [
          { services: ['000018f0-0000-1000-8000-00805f9b34fb'] }, // Common thermal printer service
        ],
        optionalServices: ['000018f0-0000-1000-8000-00805f9b34fb']
      });

      if (!this.device.gatt) {
        throw new Error('GATT not available');
      }

      // Connect to GATT server
      const server = await this.device.gatt.connect();
      
      // Get service and characteristic
      const service = await server.getPrimaryService('000018f0-0000-1000-8000-00805f9b34fb');
      this.characteristic = await service.getCharacteristic('00002af1-0000-1000-8000-00805f9b34fb');

      return true;
    } catch (error) {
      console.error('Failed to connect to printer:', error);
      return false;
    }
  }

  async disconnect(): Promise<void> {
    if (this.device && this.device.gatt) {
      await this.device.gatt.disconnect();
      this.device = null;
      this.characteristic = null;
    }
  }

  private textToBytes(text: string): Uint8Array {
    return new TextEncoder().encode(text);
  }

  private async sendCommand(command: Uint8Array): Promise<void> {
    if (!this.characteristic) {
      throw new Error('Printer not connected');
    }
    await this.characteristic.writeValue(command);
  }

  async printReceipt(data: PrintData): Promise<boolean> {
    try {
      if (!this.characteristic) {
        throw new Error('Printer not connected');
      }

      // ESC/POS commands
      const ESC = 0x1B;
      const GS = 0x1D;
      
      // Initialize printer
      await this.sendCommand(new Uint8Array([ESC, 0x40]));
      
      // Set alignment to center
      await this.sendCommand(new Uint8Array([ESC, 0x61, 0x01]));
      
      // Print restaurant header
      await this.sendCommand(new Uint8Array([ESC, 0x21, 0x30])); // Double height and width
      await this.sendCommand(this.textToBytes(`${data.restaurantName}\n`));
      
      // Reset text size
      await this.sendCommand(new Uint8Array([ESC, 0x21, 0x00]));
      await this.sendCommand(this.textToBytes(`${data.address}\n`));
      await this.sendCommand(this.textToBytes(`Tel: ${data.phone}\n`));
      
      // Print separator line
      await this.sendCommand(this.textToBytes('================================\n'));
      
      // Set alignment to left
      await this.sendCommand(new Uint8Array([ESC, 0x61, 0x00]));
      
      // Print order details
      await this.sendCommand(this.textToBytes(`Order #: ${data.orderNumber}\n`));
      await this.sendCommand(this.textToBytes(`Date: ${data.date}\n`));
      await this.sendCommand(this.textToBytes('================================\n'));
      
      // Print items
      await this.sendCommand(this.textToBytes('Item                 Qty   Price\n'));
      await this.sendCommand(this.textToBytes('--------------------------------\n'));
      
      for (const item of data.items) {
        const itemName = item.name.length > 15 ? item.name.substring(0, 15) + '...' : item.name;
        const line = `${itemName.padEnd(18)} ${item.quantity.toString().padStart(3)} ${item.total.toFixed(2).padStart(7)}\n`;
        await this.sendCommand(this.textToBytes(line));
      }
      
      await this.sendCommand(this.textToBytes('================================\n'));
      
      // Print totals
      await this.sendCommand(this.textToBytes(`Subtotal:           ₹${data.subtotal.toFixed(2).padStart(8)}\n`));
      await this.sendCommand(this.textToBytes(`GST (5%):           ₹${data.gst.toFixed(2).padStart(8)}\n`));
      await this.sendCommand(this.textToBytes('--------------------------------\n'));
      
      // Print grand total with emphasis
      await this.sendCommand(new Uint8Array([ESC, 0x21, 0x20])); // Double width
      await this.sendCommand(this.textToBytes(`TOTAL:              ₹${data.grandTotal.toFixed(2).padStart(8)}\n`));
      await this.sendCommand(new Uint8Array([ESC, 0x21, 0x00])); // Reset text size
      
      await this.sendCommand(this.textToBytes('================================\n'));
      
      // Center alignment for footer
      await this.sendCommand(new Uint8Array([ESC, 0x61, 0x01]));
      await this.sendCommand(this.textToBytes('\nThank you for dining with us!\n'));
      await this.sendCommand(this.textToBytes('Visit us again soon!\n\n'));
      
      // Cut paper (if supported)
      await this.sendCommand(new Uint8Array([GS, 0x56, 0x00]));
      
      return true;
    } catch (error) {
      console.error('Failed to print receipt:', error);
      return false;
    }
  }
}

export const thermalPrinter = new ThermalPrinter();