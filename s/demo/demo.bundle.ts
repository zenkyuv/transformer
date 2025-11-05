import {Application, Graphics} from "pixi.js"

import {Transformer} from "../index.js"

const app = new Application<HTMLCanvasElement>({
    resolution: window.devicePixelRatio,
    autoDensity: true,
    backgroundColor: 0xabcdef,
    width: 1024,
    height: 1024,
    antialias: true
})

app.stage.interactive = true
app.stage.eventMode = "static"

document.body.appendChild(app.view)
const circle = app.stage.addChild(new Graphics())

circle.beginFill(0xfedbac)
    .drawCircle(0, 0, 100)
    .endFill()
circle.pivot.set(50, 100)
circle.scale.set(1)
circle.position.set(300, 300)

app.stage.addChild(new Transformer({
    group: [circle],
    boxRotationEnabled: true,
    translateEnabled: true
}))
