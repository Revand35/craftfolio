import { ACHIEVEMENTS } from "@/lib/achievements";
import { useProgress } from "@/context/ProgressContext";
import QuestModal from "./QuestModal";

export default function AchievementPanel({ open, onClose }) {
  const { unlocked, total } = useProgress();

  return (
    <QuestModal
      open={open}
      onClose={onClose}
      title={
        <span className="flex items-center justify-between">
          Pencapaian
          <span className="font-display text-[10px] text-sun">
            🪙 {unlocked.size}/{total}
          </span>
        </span>
      }
    >
      <ul className="flex flex-col gap-2">
        {ACHIEVEMENTS.map((achievement) => {
          const done = unlocked.has(achievement.id);
          return (
            <li
              key={achievement.id}
              className={`panel pixel-border flex items-center gap-3 rounded-pixel p-3 ${
                done ? "" : "opacity-50"
              }`}
            >
              <span className="text-xl leading-none">{done ? achievement.icon : "❔"}</span>
              <div>
                <p className="font-display text-[9px] text-ink">
                  {done ? achievement.title : "???"}
                </p>
                <p className="mt-1 text-lg text-muted">
                  {done ? achievement.description : achievement.hint}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </QuestModal>
  );
}
