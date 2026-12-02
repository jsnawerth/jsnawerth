import { getTranslations } from "next-intl/server";

type SkillGroup = { title: string; items: string[] };
const groupKeys = ["web", "frameworks", "workflow"] as const;

export async function SkillsList() {
  const t = await getTranslations("about");

  return (
    <div className="skills-list">
      {groupKeys.map((key, index) => {
        const group = t.raw(`skills.${key}`) as SkillGroup;
        return (
          <section className="skill-group" key={key}>
            <p className="skill-label">
              0{index + 1} / {group.title}
            </p>
            <ul>
              {group.items.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
