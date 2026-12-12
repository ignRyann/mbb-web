import type { Plan } from "../content/site";

export function PlanGrid({ plans, note }: { plans: Plan[]; note?: string }) {
  return (
    <>
      <div className={`plans plans--${plans.length}`}>
        {plans.map((p) => <PlanCard key={p.name} plan={p} />)}
      </div>
      {note && <p className="fineprint">{note}</p>}
    </>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  const headingId = `plan-${plan.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  return (
    <article className={`plan${plan.popular ? " plan--popular" : ""}`} aria-labelledby={headingId}>
      {plan.popular && <p className="plan-flag">Most popular</p>}
      <h3 id={headingId}>{plan.name}</h3>
      <p className="plan-price">
        <strong>£{plan.price}</strong>
        <span>{plan.period === "month" ? "per month" : `for ${plan.period}`}</span>
      </p>
      {(plan.saving || plan.perDay) && (
        <p className="plan-note">{plan.saving ?? plan.perDay}</p>
      )}
      <div className="plan-desc">
        {plan.description.map((d) => <p key={d}>{d}</p>)}
      </div>
      <a className="btn btn--block" href={plan.href} target="_blank" rel="noreferrer">
        {plan.cta}
      </a>
      {groups(plan.includes).map((g) => (
        <div key={g.tag ?? "all"}>
          {g.tag && <p className="plan-group">{g.tag}</p>}
          <ul className="plan-list">
            {g.items.map((text) => <li key={text}>{text}</li>)}
          </ul>
        </div>
      ))}
    </article>
  );
}

/** Group "In person" / "Online" items under one heading each, keeping their order. */
function groups(includes: Plan["includes"]) {
  const out: { tag?: string; items: string[] }[] = [];
  for (const i of includes) {
    const last = out[out.length - 1];
    if (last && last.tag === i.tag) last.items.push(i.text);
    else out.push({ tag: i.tag, items: [i.text] });
  }
  return out;
}
