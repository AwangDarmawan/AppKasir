import { useState } from "react";

export default function TambahRak({
    open,
    onClose,
    onSubmit,
    loading,
}) {
    const [form, setForm] = useState({
        kode_rak: "",
        lokasi: "",
    });

    if (!open) return null;

    const submit = async (e) => {
  e.preventDefault();

  await onSubmit(form);

  setForm({
    kode_rak: "",
    lokasi: "",
  });
};

    return (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center p-4 z-50">
            <form
                onSubmit={submit}
                className="bg-white rounded-2xl w-full max-w-md p-6 space-y-5"
            >
                <h2 className="text-xl font-bold">
                    Tambah Rak Barang
                </h2>

                <input
                    placeholder="Kode Rak"
                    value={form.kode_rak}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            kode_rak: e.target.value,
                        })
                    }
                    className="w-full border rounded-xl px-4 py-3"
                />

                <input
                    placeholder="Lokasi"
                    value={form.lokasi}
                    onChange={(e) =>
                        setForm({
                            ...form,
                            lokasi: e.target.value,
                        })
                    }
                    className="w-full border rounded-xl px-4 py-3"
                />

                <div className="flex gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 border rounded-xl py-3"
                    >
                        Batal
                    </button>

                    <button
                        disabled={loading}
                        className="flex-1 bg-indigo-600 text-white rounded-xl py-3"
                    >
                        {loading ? "Menyimpan..." : "Simpan"}
                    </button>
                </div>
            </form>
        </div>
    );
}