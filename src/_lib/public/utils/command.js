/**
 * Binds a custom Invoker Command (`command="--..."` + `commandfor="..."`)
 * with a delegated click fallback when native CommandEvent is unavailable.
 *
 * @param {string} commandName
 * @param {(source: HTMLElement, target: HTMLElement | null) => void} onCommand
 */
export const bindCustomCommand = (commandName, onCommand) => {
  const boundAttr = `data-cmd-bound-${commandName.slice(2)}`;
  if (document.documentElement.hasAttribute(boundAttr)) return;
  document.documentElement.setAttribute(boundAttr, "true");

  if ("CommandEvent" in window) {
    document.addEventListener(
      "command",
      (event) => {
        if (event.command === commandName) {
          onCommand(event.source, event.target);
        }
      },
      true,
    );
    return;
  }

  document.addEventListener("click", (event) => {
    if (event.defaultPrevented) return;
    const button = event.target?.closest?.(`button[command="${commandName}"]`);
    if (!button) return;
    const target = document.getElementById(button.getAttribute("commandfor"));
    onCommand(button, target);
  });
};
