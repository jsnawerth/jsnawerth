import { getMessages } from "next-intl/server";

type SkillGroup = { title: string; items: string[] };
const groupKeys = ["web", "frameworks", "workflow"] as const;
type SkillGroupKey = (typeof groupKeys)[number];

export async function SkillsList() {
  const messages = await getMessages();
  const skillGroups = messages.about.skills as Record<SkillGroupKey, SkillGroup>;

  return (
    <div className="skills-list">
      {groupKeys.map((key, index) => {
        const group = skillGroups[key];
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
