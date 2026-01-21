const fs = require("fs");

module.exports = (client) => {
  client.handlePrefixCommands = async (commandFolders) => {
    for (const folder of commandFolders) {
      const commandFiles = fs
        .readdirSync(`./prefix_commands/${folder}`)
        .filter((file) => file.endsWith(".js"));

      for (const file of commandFiles) {
        const command = require(`../prefix_commands/${folder}/${file}`);
        // Expect each file to export { name, execute }
        if (!command.name) continue;
        client.prefixCommands.set(command.name, command);
        console.log(`Loaded prefix command: ${command.name}`);
      }
    }
  };
};
