---
title: 'Weight Painting'
description: 'Which bone moves which part of the armor? Steel shouldn’t bend like leather, after all.'
step: 4
image: '/games/blackbird/images/weightpainting/test_pose_wp_shaded.png'
---

In weight painting, I define how strongly each bone influences the model. With armor, that mostly means deciding what stays rigid.

## Rigid or flexible

The helmet is attached to the head socket with full weight (1.0). That keeps it firm, so it doesn’t wobble with every movement of the head. Boots and gloves have to give at the joints, and the chest and legs get small crumple zones, too. It doesn’t have to be physically correct, it just has to look believable in the game.

::bild{src="/games/blackbird/images/weightpainting/helmet_socket_weightpaint.png" alt="Helmet before weight painting"}
::

::bild{src="/games/blackbird/images/weightpainting/helmet_weightpainted.png" alt="Helmet with full weight on the head socket"}
::

## The sword stays in Blender

I animate the sword along with the character in Blender so I can judge the attacks. I leave it out of the export, because in the game it is attached to the weapon socket. The same goes for the rest of the equipment.

The gloves are the exception. They need finger movement, so the game swaps the entire hands.

## Test, fix, test again

Only an extreme pose shows whether the weights are right. If something clips into something else, I go back and fix it.

::bild{src="/games/blackbird/images/weightpainting/test_pose_wp.png" alt="Test pose with colored weights"}
::

::bild{src="/games/blackbird/images/weightpainting/test_pose_wp_shaded.png" alt="The same test pose with the finished material"}
::
