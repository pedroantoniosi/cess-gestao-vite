// RECONSTRUÍDO: este arquivo estava vazio/corrompido no RAR enviado.
// Mantém as ações de "Salvar" / "Descartar" registradas pela página atual do CMS.
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface CMSActions {
  save: () => void;
  discard: () => void;
}

interface CMSChangesContextValue {
  registerActions: (actions: CMSActions | null) => void;
  saveChanges: () => void;
  discardChanges: () => void;
  hasActions: boolean;
}

const CMSChangesContext = createContext<CMSChangesContextValue | null>(null);

export function CMSChangesProvider({ children }: { children: ReactNode }) {
  const [actions, setActions] = useState<CMSActions | null>(null);

  const registerActions = useCallback((next: CMSActions | null) => {
    setActions(next);
  }, []);

  const saveChanges = useCallback(() => actions?.save(), [actions]);
  const discardChanges = useCallback(() => actions?.discard(), [actions]);

  const value = useMemo(
    () => ({
      registerActions,
      saveChanges,
      discardChanges,
      hasActions: actions !== null,
    }),
    [registerActions, saveChanges, discardChanges, actions],
  );

  return (
    <CMSChangesContext.Provider value={value}>
      {children}
    </CMSChangesContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCMSChanges() {
  const context = useContext(CMSChangesContext);
  if (!context) {
    throw new Error("useCMSChanges deve ser usado dentro de CMSChangesProvider");
  }
  return context;
}
