function SkillList({ src, skill, badge, badgeBg = "#39FF14", badgeColor = "#222" }) {
  return (
    <span className="skillItem">
      {badge ? (
        <span
          aria-hidden="true"
          style={{
            width: "20px",
            height: "20px",
            borderRadius: "999px",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: badgeBg,
            color: badgeColor,
            fontSize: "12px",
            lineHeight: 1,
            flexShrink: 0,
          }}
        >
          {badge}
        </span>
      ) : (
        <img src={src} alt="Checkmark icon" />
      )}
      <p>{skill}</p>
    </span>
  );
}

export default SkillList;
