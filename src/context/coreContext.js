import { createContext } from "react";

// This module only exports the context object (no components) so Fast Refresh
// stays happy when React components are in separate files.
export const AppContext = createContext(null);
