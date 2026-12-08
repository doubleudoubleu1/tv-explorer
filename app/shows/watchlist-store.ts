// Demo-Speicher im RAM — später kommt die echte DB dazu.
// Flüchtig: Nach einem Server-Neustart (oder manchmal nach Hot-Reload) ist
// alles wieder leer. Das ist für diese Übung gewollt.

// Serienzeichen auf der Watchlist (Reihenfolge = Einfüge-Reihenfolge)
export const watchlist: string[] = [];

// Like-Zähler pro Serie, Key = Serienname
export const likes: Record<string, number> = {};