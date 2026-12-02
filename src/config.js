// The table comes from the link the guest opened (/table/13, later from a QR code on the table).
// It's kept in sessionStorage, so it survives page changes and refreshes but is separate
// per browser tab: two tabs can be two different tables, which is handy for demos.
const TABLE_KEY = "tableNumber";

// Fallback for browsers that block sessionStorage
let memoryTableNumber = null;

export function getTableNumber() {
    try {
        const stored = sessionStorage.getItem(TABLE_KEY);
        return stored ? Number(stored) : memoryTableNumber;
    } catch {
        return memoryTableNumber;
    }
}

export function setTableNumber(tableNumber) {
    memoryTableNumber = tableNumber;

    try {
        sessionStorage.setItem(TABLE_KEY, String(tableNumber));
    } catch {
        // Storage unavailable: the table is remembered until a refresh
    }
}
