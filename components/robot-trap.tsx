/** A field people never see or reach. Spam robots fill it in, which gives them away. */
export function RobotTrap() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px]">
      <input name="website" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
