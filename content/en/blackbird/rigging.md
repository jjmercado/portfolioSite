---
title: 'Rigging with Rigify'
description: 'A skeleton for the character, with anchor points for swappable armor. And two error messages that cost me time.'
step: 3
image: '/games/blackbird/images/rigging/char_rig.png'
---

For the skeleton I use Rigify, an add-on that ships with Blender. It turns a simple meta-rig into a complete control rig.

## No need for a face

The character needs no facial expressions under the helmet, so I deleted all the face bones.

::bild{src="/games/blackbird/images/rigging/rigify_rig_delete_face.png" alt="Face bones selected in the Rigify rig"}
::

::bild{src="/games/blackbird/images/rigging/rig_face_del.png" alt="Rig without face bones"}
::

## Mistake 1: the hidden bone

There is a tiny face bone inside the head that is easy to miss. If it stays, Rigify stops with an error message.

::bild{src="/games/blackbird/images/rigging/error_when_not_upgrade_face.png" alt="Rigify error message caused by a leftover face bone"}
::

::bild{src="/games/blackbird/images/rigging/hidden_face_bone.png" alt="The hidden face bone inside the head"}
::

## Mistake 2: bones that don’t touch

Some bones have to connect exactly, for example in the spine. If you move one of them by accident, the rig can no longer be generated.

::bild{src="/games/blackbird/images/rigging/spine_not_overlapped.png" alt="Spine with a gap between two bones" caption="Wrong: there is a gap between the bones."}
::

::bild{src="/games/blackbird/images/rigging/spine_overlapped.png" alt="Spine with properly connected bones" caption="Right: the ends meet exactly."}
::

::bild{src="/games/blackbird/images/rigging/disjoint_error_message.png" alt="Rigify error message about disconnected bones"}
::

## Sockets for equipment

Armor and weapons should be swappable in the game. To make that possible, the rig has extra bones that act as anchor points: for the helmet, shoulders, chest, hands, legs, shoes and weapon.

::bild{src="/games/blackbird/images/rigging/char_meta_rig.png" alt="Meta-rig with sockets marked in color"}
::

## The finished rig

::bild{src="/games/blackbird/images/rigging/char_rig.png" alt="Finished control rig of the character"}
::
