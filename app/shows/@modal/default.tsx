// Parallel-Route-Slot: wenn gerade NICHTS abgefangen wird
// (Direktaufruf/Reload von /shows/[id]), rendert der Slot nichts.
// Jeder benannte Slot braucht eine default.tsx, sonst meldet der
// Build „missing default".
export default function Default() {
  return null;
}