import { test } from "node:test";
import assert from "node:assert/strict";
import { channelLang, textLang, imageLang, dataLang } from "../src/lang.js";

test("languages follow meme text before declarations", () => {
  const fr = "https://api.memegen.link/images/wkh/Le_recrutement_de_juniors/Les_bo%C3%AEtes_tech/Pourquoi_on_n'arrive_plus_%C3%A0_trouver_de_seniors_~q.png?font=impact";
  const en = "https://api.memegen.link/images/spiderman/Dev_who_stopped_reading_code/AI_agent_that_never_read_the_docs.png?font=impact";
  assert.equal(imageLang(fr, "en"), "fr");
  assert.equal(imageLang(en), "en");
  assert.equal(imageLang("https://api.memegen.link/images/wkh/Junior_hiring/Tech_companies/Why_can't_we_find_any_seniors_~q.png?font=impact"), "en");
  assert.equal(imageLang("https://i.imgflip.com/1ur9b0.jpg", "fr"), "fr");
  assert.equal(imageLang("https://i.imgflip.com/1ur9b0.jpg"), null);
  assert.equal(imageLang("https://api.memegen.link/images/wkh/Le_%ZZ_texte.png"), "fr");
  assert.equal(textLang("hello"), null);
  assert.equal(textLang("Burn Claude's 2x quota over the holidays"), "en"); // possessive 's is not French
  assert.equal(channelLang("linkedin"), "fr");
  assert.equal(channelLang("x"), "en");
  assert.equal(dataLang({ title: "the docs", nested: [{ text: "and the code" }], image_item_id: "le" }), "en");
});
