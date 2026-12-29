# My skin

A skin for [cState](https://github.com/cstate/cstate) status pages.

<!-- Add one picture of the page here, 1280 x 800 pixels: picture.png -->

## Use it

In the folder of your status page:

```bash
git submodule add https://github.com/you/cstate-skin-my-skin themes/cstate-skin-my-skin
```

In `config.yml`, put the skin before `cstate` and choose it:

```yml
theme: [cstate-skin-my-skin, cstate]
params:
  skin: my-skin
```

## Change it

Colours, type and shape are in `layouts/partials/skins/my-skin/skin.css.html`. The guide is on https://cstate.app/docs/skins/.
