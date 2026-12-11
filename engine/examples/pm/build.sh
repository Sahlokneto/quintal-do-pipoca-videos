#!/bin/sh
# uso (dentro de engine/): sh examples/pm/build.sh natal  -> work/natal.html
d=examples/pm
cat danca_head.js danca_map.js pique2_kid.js $d/pm_head.js common_faces.js qp_lib.js qp_lib2.js $d/pm_core.js $d/$1_spec.js common_frameon.js common_framec.js qp_tail.js > work/$1.html
