/**
 * Helper to test browser hardware capabilities (Web Bluetooth API & WebUSB API).
 */

export function isWebBluetoothSupported() {
  return typeof window !== 'undefined' && 'bluetooth' in navigator;
}

export function isWebUSBSupported() {
  return typeof window !== 'undefined' && 'usb' in navigator;
}

export async function requestBluetoothDevice() {
  if (!isWebBluetoothSupported()) {
    throw new Error('Web Bluetooth API is not supported in this browser. Please use Chrome, Edge, or Opera.');
  }

  try {
    const device = await navigator.bluetooth.requestDevice({
      acceptAllDevices: true,
      optionalServices: ['battery_service', 'device_information']
    });

    return {
      success: true,
      name: device.name || 'Unnamed Bluetooth Device',
      id: device.id,
      connected: device.gatt ? device.gatt.connected : false
    };
  } catch (error) {
    if (error.name === 'NotFoundError') {
      return { success: false, cancelled: true, message: 'Selection cancelled by user.' };
    }
    throw error;
  }
}

export async function requestUSBDevice() {
  if (!isWebUSBSupported()) {
    throw new Error('WebUSB API is not supported in this browser. Please use Chrome or Edge.');
  }

  try {
    const device = await navigator.usb.requestDevice({ filters: [] });
    return {
      success: true,
      productName: device.productName || 'Generic USB Device',
      vendorId: '0x' + device.vendorId.toString(16).padStart(4, '0'),
      productId: '0x' + device.productId.toString(16).padStart(4, '0'),
      serialNumber: device.serialNumber || 'N/A'
    };
  } catch (error) {
    if (error.name === 'NotFoundError') {
      return { success: false, cancelled: true, message: 'Selection cancelled by user.' };
    }
    throw error;
  }
}
