import { Check, Pencil, Trash2, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { useCMSChanges } from "@/components/Cms/context/CMSChangesContext";
import timeData from "@/components/Time/TimeData";

type TeamMember = (typeof timeData)[number];

const STORAGE_KEY = "cess-cms-time";

export default function CmsTime() {
  const [savedData, setSavedData] = useState<TeamMember[]>(timeData);
  const [draftData, setDraftData] = useState<TeamMember[]>(timeData);

  const [editingId, setEditingId] = useState<TeamMember["id"] | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const { registerActions } = useCMSChanges();

  // Carregar dados persistidos
  useEffect(() => {
    let cancelled = false;

    queueMicrotask(() => {
      if (cancelled) return;

      try {
        const storedData = localStorage.getItem(STORAGE_KEY);

        if (storedData) {
          const parsedData = JSON.parse(storedData) as TeamMember[];

          if (Array.isArray(parsedData)) {
            setSavedData(parsedData);
            setDraftData(parsedData);
          }
        }
      } catch (error) {
        console.error("Erro ao carregar integrantes:", error);
      } finally {
        setIsLoaded(true);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Categorias disponíveis
  const categorias = Array.from(
    new Set(timeData.map((item) => item.categoria)),
  );

  // Estilização dos inputs
  const inputClass =
    "w-full min-w-25 bg-neutral-800 border border-neutral-700 rounded-lg px-3 py-2 text-white text-sm outline-none focus:border-green-500";

  // Atualizar informações temporariamente
  const handleChange = useCallback(
    <K extends keyof TeamMember>(
      id: TeamMember["id"],
      field: K,
      value: TeamMember[K],
    ) => {
      setDraftData((current) =>
        current.map((item) =>
          item.id === id ? { ...item, [field]: value } : item,
        ),
      );
    },
    [],
  );

  // Salvar alterações
  const handleSave = useCallback(() => {
    try {
      const updatedData = [...draftData];

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedData));

      setSavedData(updatedData);
      setDraftData(updatedData);
      setEditingId(null);

      console.log("Alterações salvas com sucesso!");
    } catch (error) {
      console.error("Erro ao salvar alterações:", error);
    }
  }, [draftData]);

  // Descartar alterações
  const handleDiscard = useCallback(() => {
    setDraftData([...savedData]);
    setEditingId(null);
  }, [savedData]);

  // Registrar funções no contexto global
  useEffect(() => {
    if (!isLoaded) return;

    registerActions({
      save: handleSave,
      discard: handleDiscard,
    });

    return () => {
      registerActions(null);
    };
  }, [isLoaded, registerActions, handleSave, handleDiscard]);

  // Cancelar edição individual
  const cancelEditing = (id: TeamMember["id"]) => {
    const original = savedData.find((item) => item.id === id);

    if (!original) return;

    setDraftData((current) =>
      current.map((item) => (item.id === id ? original : item)),
    );

    setEditingId(null);
  };

  // Excluir integrante temporariamente
  const handleDelete = (id: TeamMember["id"]) => {
    setDraftData((current) => current.filter((item) => item.id !== id));

    if (editingId === id) {
      setEditingId(null);
    }
  };

  return (
    <section className="p-2 overflow-x-auto">
      <table className="w-full text-left border-collapse">
        {/* Cabeçalho */}
        <thead>
          <tr className="border-b border-neutral-700 text-gray-400 text-sm bg-neutral-800">
            <th className="p-3">Integrante</th>
            <th className="p-3">Ocupação</th>
            <th className="p-3">Categoria</th>
            <th className="p-3">Lattes</th>
            <th className="p-3 text-center">Ações</th>
          </tr>
        </thead>

        {/* Integrantes */}
        <tbody>
          {draftData.map((item) => {
            const isEditing = editingId === item.id;

            return (
              <tr
                key={item.id}
                className="border-b border-green-500/40 hover:bg-neutral-900 transition-colors text-white"
              >
                {/* Integrante */}
                <td className="p-3">
                  <div className="flex items-center gap-3 min-w-60">
                    <img
                      src={item.image}
                      alt={item.nome}
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded-full object-cover"
                    />

                    {isEditing ? (
                      <input
                        value={item.nome}
                        onChange={(e) =>
                          handleChange(item.id, "nome", e.target.value)
                        }
                        className={inputClass}
                        placeholder="Nome"
                      />
                    ) : (
                      <span className="font-medium text-gray-200">
                        {item.nome}
                      </span>
                    )}
                  </div>
                </td>

                {/* Ocupação */}
                <td className="p-3 text-sm text-gray-200">
                  {isEditing ? (
                    <input
                      value={item.ocupacao}
                      onChange={(e) =>
                        handleChange(item.id, "ocupacao", e.target.value)
                      }
                      className={inputClass}
                      placeholder="Ocupação"
                    />
                  ) : (
                    item.ocupacao
                  )}
                </td>

                {/* Categoria */}
                <td className="p-3">
                  {isEditing ? (
                    <select
                      value={item.categoria}
                      onChange={(e) =>
                        handleChange(
                          item.id,
                          "categoria",
                          e.target.value as TeamMember["categoria"],
                        )
                      }
                      className={inputClass}
                    >
                      {categorias.map((categoria) => (
                        <option key={categoria} value={categoria}>
                          {categoria}
                        </option>
                      ))}
                    </select>
                  ) : (
                    item.categoria
                  )}
                </td>

                {/* Lattes */}
                <td className="p-3">
                  {isEditing ? (
                    <input
                      value={item.lattes}
                      onChange={(e) =>
                        handleChange(item.id, "lattes", e.target.value)
                      }
                      className={inputClass}
                      placeholder="Link Lattes"
                    />
                  ) : (
                    <a
                      href={item.lattes}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green-500 hover:underline text-sm"
                    >
                      Acessar
                    </a>
                  )}
                </td>

                {/* Ações */}
                <td className="p-3">
                  <div className="flex justify-center gap-2">
                    {isEditing ? (
                      <>
                        <button
                          type="button"
                          title="Finalizar edição"
                          onClick={() => setEditingId(null)}
                          className="p-2 rounded-lg text-green-500 hover:bg-green-500/10 cursor-pointer"
                        >
                          <Check size={18} />
                        </button>

                        <button
                          type="button"
                          title="Cancelar edição"
                          onClick={() => cancelEditing(item.id)}
                          className="p-2 rounded-lg text-red-500 hover:bg-red-500/10 cursor-pointer"
                        >
                          <X size={18} />
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          type="button"
                          title="Editar integrante"
                          onClick={() => setEditingId(item.id)}
                          className="p-2 rounded-lg text-green-500 hover:bg-green-500/10 cursor-pointer"
                        >
                          <Pencil size={18} />
                        </button>

                        <button
                          type="button"
                          title="Excluir integrante"
                          onClick={() => handleDelete(item.id)}
                          className="p-2 rounded-lg text-red-500 hover:bg-red-500/10 cursor-pointer"
                        >
                          <Trash2 size={18} />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Estado vazio */}
      {draftData.length === 0 && (
        <p className="text-center text-neutral-500 py-10">
          Nenhum integrante encontrado.
        </p>
      )}
    </section>
  );
}
