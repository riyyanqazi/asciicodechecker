let userchar = prompt("Enter one letter and see its ASCII code:");
if (userchar && userchar.length === 1) {
  if (/^[A-Za-z]$/.test(userchar)) {
    document.writeln(
      `ASCII code of '${userchar}' is ${userchar.charCodeAt(0)}`
    );
  } else {
    document.writeln("Please enter a letter only (A-Z or a-z).");
  }
} else {
  document.writeln("Please enter only one letter.");
}
