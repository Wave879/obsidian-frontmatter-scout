import { Notice, Plugin } from "obsidian";
import { reportText, SCANNERS } from "../../src/scanners";
export default class FreeScoutPlugin extends Plugin {
  onload(): void {
    const scanner = SCANNERS["frontmatter-scout"];
    this.addCommand({ id: "scan-frontmatter-scout", name: scanner.command, callback: () => new Notice(reportText("frontmatter-scout", scanner.run(this.app)), 12000) });
  }
}