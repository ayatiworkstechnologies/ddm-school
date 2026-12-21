export const rupees = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

/** Fees are listed by Roman numeral from Class I, and by name before that */
export const feeClassName = (classes: string) => (/^[IVX]/.test(classes) ? `Class ${classes}` : classes);
