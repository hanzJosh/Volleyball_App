import React from "react";

function FilterBar({
  skillLevels,
  positions,
  selectedSkill,
  onSkillChange,
  selectedPosition,
  onPositionChange,
  searchQuery,
  onSearchChange,
  onReset
}) {
  return (
    <div className="filter-bar">
      <input
        type="text"
        placeholder="Search venue or session title..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="filter-input"
      />

      <select
        value={selectedSkill}
        onChange={(e) => onSkillChange(e.target.value)}
        className="filter-select"
      >
        <option value="All">All Skill Levels</option>
        {skillLevels.map((level) => (
          <option key={level} value={level}>
            {level}
          </option>
        ))}
      </select>

      <select
        value={selectedPosition}
        onChange={(e) => onPositionChange(e.target.value)}
        className="filter-select"
      >
        <option value="All">All Positions Needed</option>
        {positions.map((pos) => (
          <option key={pos} value={pos}>
            {pos}
          </option>
        ))}
      </select>

      <button type="button" onClick={onReset} className="btn-secondary">
        Reset
      </button>
    </div>
  );
}

export default FilterBar;