// SCENES — chapter 6 "Bật mấy độ thì đúng?" (owned by the chapter agent)
for (const id of IDS) SCENES[id] = SCENES[id] || ((id) => { sketchPage({ grid: "dots" }); chTag(); handLetter(id, CX, 540, 90, { face: "hand", key: "ph" + id }); });
