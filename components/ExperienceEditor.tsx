"use client";

import { ArrowDown, ArrowUp, Plus, Save, Trash2 } from "lucide-react";
import type { Experience } from "@/lib/types";
import { GlassButton } from "./liquid-glass/glass-button";
import { GlassCard } from "./liquid-glass/glass-card";

type Props = {
  entries: Experience[];
  onChange: (entries: Experience[]) => void;
  onSave: () => Promise<void>;
  dirty: boolean;
  busy: boolean;
};

export default function ExperienceEditor({
  entries,
  onChange,
  onSave,
  dirty,
  busy,
}: Props) {
  function update(id: string, changes: Partial<Experience>) {
    onChange(
      entries.map((item) => (item.id === id ? { ...item, ...changes } : item)),
    );
  }
  function move(index: number, delta: number) {
    const next = [...entries];
    next.splice(index + delta, 0, ...next.splice(index, 1));
    onChange(next);
  }
  function add() {
    onChange([
      {
        id: crypto.randomUUID(),
        role: "",
        company: "",
        start: "",
        end: "",
        description: "",
      },
      ...entries,
    ]);
  }
  return (
    <form
      className="settings-form experience-form"
      onSubmit={(event) => {
        event.preventDefault();
        void onSave();
      }}
    >
      <GlassButton
        className="studio-action new-role"
        icon={<Plus />}
        iconPosition="start"
        disabled={busy || entries.length >= 25}
        onClick={add}
      >
        Tambah pengalaman
      </GlassButton>
      {!entries.length && (
        <p>Bagian pengalaman akan disembunyikan saat daftar kosong.</p>
      )}
      {entries.map((entry, index) => (
        <GlassCard
          className="editor-card job-form"
          key={entry.id}
          tint={0.65}
          blur={10}
          optics={{
            tintColor: "#102640",
            borderAlpha: 0.17,
            borderColor: "#ffffff",
          }}
        >
          <fieldset disabled={busy}>
            <legend className="sr-only">Pengalaman {index + 1}</legend>
            <div className="job-controls">
              <h2>{entry.role || "Pengalaman baru"}</h2>
              <button
                className="icon-button"
                aria-label={`Naikkan pengalaman ${index + 1}`}
                type="button"
                disabled={index === 0}
                onClick={() => move(index, -1)}
              >
                <ArrowUp size={17} />
              </button>
              <button
                className="icon-button"
                aria-label={`Turunkan pengalaman ${index + 1}`}
                type="button"
                disabled={index === entries.length - 1}
                onClick={() => move(index, 1)}
              >
                <ArrowDown size={17} />
              </button>
              <button
                className="icon-button delete-button"
                type="button"
                aria-label={`Hapus pengalaman ${index + 1}`}
                onClick={() => {
                  if (
                    confirm(
                      `Hapus ${entry.role || "pengalaman ini"} dari daftar? Perubahan berlaku setelah disimpan.`,
                    )
                  ) {
                    onChange(entries.filter((item) => item.id !== entry.id));
                  }
                }}
              >
                <Trash2 size={17} />
              </button>
            </div>
            <div className="form-grid">
              <label className="field">
                Jabatan
                <input
                  value={entry.role}
                  required
                  maxLength={100}
                  onChange={(e) => update(entry.id, { role: e.target.value })}
                />
              </label>
              <label className="field">
                Perusahaan atau organisasi
                <input
                  value={entry.company}
                  required
                  maxLength={120}
                  onChange={(e) =>
                    update(entry.id, { company: e.target.value })
                  }
                />
              </label>
              <label className="field">
                Mulai
                <input
                  type="month"
                  placeholder="2024-02"
                  min="1900-01"
                  max="2099-12"
                  value={entry.start}
                  required
                  onChange={(e) => update(entry.id, { start: e.target.value })}
                />
              </label>
              <label className="field">
                Selesai
                <input
                  type="month"
                  placeholder="2025-12"
                  value={entry.end}
                  min={entry.start || "1900-01"}
                  max="2099-12"
                  onChange={(e) => update(entry.id, { end: e.target.value })}
                />
                <small>Kosongkan jika masih aktif.</small>
              </label>
            </div>
            <label className="field">
              Deskripsi
              <textarea
                rows={3}
                maxLength={800}
                value={entry.description}
                onChange={(e) =>
                  update(entry.id, { description: e.target.value })
                }
              />
            </label>
          </fieldset>
        </GlassCard>
      ))}
      <div className="save-bar">
        <span>
          {dirty ? "Ada perubahan belum disimpan" : "Daftar sesuai portofolio"}
        </span>
        <GlassButton
          type="submit"
          material="tinted"
          className="studio-save"
          icon={<Save />}
          iconPosition="start"
          disabled={busy || !dirty}
        >
          {busy ? "Menyimpan…" : "Simpan pengalaman"}
        </GlassButton>
      </div>
    </form>
  );
}
