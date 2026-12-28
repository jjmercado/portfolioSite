---
title: 'Textures and Normal Maps'
description: 'How 26,906 triangles look almost like 5.6 million.'
step: 2
image: '/games/blackbird/images/texturing/texturing_result.png'
---

A normal map stores how light falls on the surface of the detailed model. The simple model uses that information and looks much finer than it really is.

| Model | Triangles |
| :--- | :--- |
| High-poly | about 5,637,000 |
| Low-poly in the game | 26,906 |

::clip{src="/games/blackbird/videos/result_texturing_without_normal.mp4" caption="Without a normal map, the surface looks flat."}
::

::clip{src="/games/blackbird/videos/result_texturing_with_normal.mp4" caption="With a normal map, edges and grooves become visible."}
::

## Practicing on the sword

I tried the workflow on the sword first. It starts with UV unwrapping, which means unfolding the 3D surface onto a flat plane.

::bild{src="/games/blackbird/images/texturing/uv_editing.png" alt="UV unwrapping of the sword in Blender"}
::

## The Shade Flat mistake

In my first bake, the hard polygon edges showed through the texture. The reason: the low-poly model was set to **Shade Flat**.

::bild{src="/games/blackbird/images/texturing/sword_normal_map.png" alt="Normal map with visible polygon edges" caption="Shade Flat: the edges show through."}
::

With **Shade Smooth** set before baking, the surface comes out clean.

::bild{src="/games/blackbird/images/texturing/sword_normal_map_current.png" alt="Clean normal map without polygon edges" caption="Shade Smooth: the surface stays smooth."}
::

## Color and material

Next come the base color and the maps for metallic and roughness. They control how shiny each area is, so that the blade stands out from the grip.

::bild{src="/games/blackbird/images/texturing/sword_color.png" alt="Color texture of the sword"}
::

::bild{src="/games/blackbird/images/texturing/sword_metal.png" alt="Metallic texture of the sword"}
::

::clip{src="/games/blackbird/videos/sword_normalmap_result.mp4" caption="The finished sword."}
::

## Leaving color to the engine

At first I wanted to bake the armor colors into a texture. Now I control them for each piece of armor through the material in the engine. That allows for different color variants later without texturing each one separately.

::clip{src="/games/blackbird/videos/material_color_update.mp4" caption="Testing different colors on the same armor."}
::
