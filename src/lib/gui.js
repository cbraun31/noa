import { AdvancedDynamicTexture, Rectangle, Control} from '@babylonjs/gui';
/**
 * GUI subsystem – wraps @babylonjs/gui for easy access from `Engine`.
 * @typedef {import('../index').Engine} Engine
 * @class
 */
export class GUI {

  constructor(noa, scene) {
    /** @private @type {Engine} */
    this.noa = noa;
    /** @private @type {import('@babylonjs/core').Scene} */
    this.scene = scene;

    /** @private @type {import('@babylonjs/gui').AdvancedDynamicTexture} */
    this.advancedTexture = AdvancedDynamicTexture.CreateFullscreenUI(
      'UI',
      true,
      scene
    );
    this.addRect()
  }
  addRect() {
    var rect1 = new Rectangle();
    rect1.width = 0.2;
    rect1.height = "40px";
    rect1.color = "Orange";
    rect1.thickness = 4;
    rect1.background = "green";
    rect1.alpha = 0.7;
    rect1.horizontalAlignment = Control.HORIZONTAL_ALIGNMENT_RIGHT
    this.advancedTexture.addControl(rect1)
  }
}

