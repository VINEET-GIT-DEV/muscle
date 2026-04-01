
export const muscles = [
  { id: 'chest', name: 'Chest', group: 'front' },
  { id: 'front-deltoids', name: 'Front Deltoids', group: 'front' },
  { id: 'biceps', name: 'Biceps', group: 'front' },
  { id: 'forearm', name: 'Forearms', group: 'front' },
  { id: 'abs', name: 'Abs', group: 'front' },
  { id: 'obliques', name: 'Obliques', group: 'front' },
  { id: 'quadriceps', name: 'Quadriceps', group: 'front' },
  { id: 'calves', name: 'Calves', group: 'front' },
  { id: 'trapezius', name: 'Trapezius', group: 'back' },
  { id: 'upper-back', name: 'Upper Back', group: 'back' },
  { id: 'lower-back', name: 'Lower Back', group: 'back' },
  { id: 'back-deltoids', name: 'Back Deltoids', group: 'back' },
  { id: 'triceps', name: 'Triceps', group: 'back' },
  { id: 'gluteal', name: 'Glutes', group: 'back' },
  { id: 'hamstring', name: 'Hamstrings', group: 'back' },
];
export const exercises = [
  // Chest
  { id: 'bench-press', name: 'Barbell Bench Press', muscleId: 'chest', description: 'Lie on a flat bench. Unrack the bar and slowly lower it to your chest. Press the bar back up to the starting position.', difficulty: 'Intermediate', equipment: 'Barbell, Bench', videoId: 'rT7DgCr-3pg' },
  { id: 'push-up', name: 'Push Up', muscleId: 'chest', description: 'Start in a plank position. Lower your body until your chest nearly touches the floor. Push yourself back up.', difficulty: 'Beginner', equipment: 'Bodyweight', videoId: 'IODxDxX7oi4' },
  { id: 'dumbbell-flyes', name: 'Dumbbell Flyes', muscleId: 'chest', description: 'Lie on a bench with dumbbells over your chest. Lower them in an arc out to your sides, then bring them back up.', difficulty: 'Intermediate', equipment: 'Dumbbells, Bench', videoId: 'eozdVDA78K0' },
  { id: 'incline-dumbbell-press', name: 'Incline Dumbbell Press', muscleId: 'chest', description: 'Set a bench to a 30-45 degree incline. Press dumbbells upward from your chest.', difficulty: 'Intermediate', equipment: 'Dumbbells, Incline Bench', videoId: '8iPEnn-ltC8' },
  { id: 'cable-crossover', name: 'Cable Crossover', muscleId: 'chest', description: 'Stand between two high cable pulleys. Pull the handles down and together in front of your chest.', difficulty: 'Intermediate', equipment: 'Cable Machine', videoId: 'taI4XduLpTk' },
  { id: 'chest-dips', name: 'Chest Dips', muscleId: 'chest', description: 'Using parallel bars, lower your body until your shoulders are below your elbows. Lean forward to target the chest.', difficulty: 'Advanced', equipment: 'Dip Station', videoId: '2z8JmcrW-As' },
  { id: 'machine-pec-deck', name: 'Machine Pec Deck', muscleId: 'chest', description: 'Sit on the machine with your forearms on the pads. Squeeze the pads together in front of your chest.', difficulty: 'Beginner', equipment: 'Pec Deck Machine', videoId: 'eozdVDA78K0' },

  // Front Deltoids
  { id: 'overhead-press', name: 'Overhead Press', muscleId: 'front-deltoids', description: 'Stand with the bar on your front shoulders. Press the bar overhead until your arms are locked.', difficulty: 'Intermediate', equipment: 'Barbell', videoId: '6Z15_WdXmVw' },
  { id: 'front-dumbbell-raise', name: 'Front Dumbbell Raise', muscleId: 'front-deltoids', description: 'Hold dumbbells in front of your thighs. Raise them straight up in front of you until parallel to the floor.', difficulty: 'Beginner', equipment: 'Dumbbells', videoId: '-t7fuZ0KhDA' },
  { id: 'arnold-press', name: 'Arnold Press', muscleId: 'front-deltoids', description: 'Sit with dumbbells in front of your face, palms facing you. Press up while rotating your wrists so palms face forward at the top.', difficulty: 'Intermediate', equipment: 'Dumbbells, Bench', videoId: '6Z15_WdXmVw' },
  { id: 'seated-barbell-press', name: 'Seated Barbell Press', muscleId: 'front-deltoids', description: 'Sit on a bench with back support. Press a barbell overhead from your upper chest.', difficulty: 'Intermediate', equipment: 'Barbell, Bench', videoId: '6Z15_WdXmVw' },
  { id: 'cable-front-raise', name: 'Cable Front Raise', muscleId: 'front-deltoids', description: 'Using a low cable pulley, face away from the machine and raise the handle straight out in front of you.', difficulty: 'Beginner', equipment: 'Cable Machine', videoId: '-t7fuZ0KhDA' },
  { id: 'upright-row', name: 'Upright Row', muscleId: 'front-deltoids', description: 'Hold a barbell with a narrow grip. Pull it straight up towards your chin, keeping your elbows high.', difficulty: 'Intermediate', equipment: 'Barbell', videoId: 'amCU-ziHITM' },
  { id: 'lateral-raise', name: 'Dumbbell Lateral Raise', muscleId: 'front-deltoids', description: 'Stand holding a dumbbell in each hand. Raise your arms out to the sides until they are parallel with the floor.', difficulty: 'Beginner', equipment: 'Dumbbells', videoId: '3VcKaXpzqRo' },

  // Biceps
  { id: 'barbell-curl', name: 'Barbell Curl', muscleId: 'biceps', description: 'Stand holding a barbell with an underhand grip. Curl the bar up towards your chest.', difficulty: 'Beginner', equipment: 'Barbell', videoId: 'ykJmrZ5v0Oo' },
  { id: 'hammer-curl', name: 'Hammer Curl', muscleId: 'biceps', description: 'Stand holding a dumbbell in each hand with a neutral grip. Curl the weights up towards your shoulders.', difficulty: 'Beginner', equipment: 'Dumbbells', videoId: 'zC3nLlEvin4' },
  { id: 'incline-dumbbell-curl', name: 'Incline Dumbbell Curl', muscleId: 'biceps', description: 'Sit on an incline bench. Let your arms hang straight down, then curl the dumbbells up.', difficulty: 'Intermediate', equipment: 'Dumbbells, Incline Bench', videoId: 'soxrZlIl35U' },
  { id: 'preacher-curl', name: 'Preacher Curl', muscleId: 'biceps', description: 'Sit at a preacher bench with your upper arms resting on the pad. Curl the weight up.', difficulty: 'Beginner', equipment: 'EZ Bar, Preacher Bench', videoId: 'fIWP-FRFNU0' },
  { id: 'concentration-curl', name: 'Concentration Curl', muscleId: 'biceps', description: 'Sit on a bench, resting your elbow on your inner thigh. Curl a dumbbell up towards your shoulder.', difficulty: 'Beginner', equipment: 'Dumbbell, Bench', videoId: 'zC3nLlEvin4' },
  { id: 'cable-bicep-curl', name: 'Cable Bicep Curl', muscleId: 'biceps', description: 'Attach a straight bar to a low cable pulley. Stand facing the machine and curl the bar up.', difficulty: 'Beginner', equipment: 'Cable Machine', videoId: 'ykJmrZ5v0Oo' },
  { id: 'reverse-barbell-curl', name: 'Reverse Barbell Curl', muscleId: 'biceps', description: 'Hold a barbell with an overhand grip. Curl it up towards your chest, targeting the brachialis and forearms.', difficulty: 'Intermediate', equipment: 'Barbell', videoId: 'nRgxYX2Ve9w' },

  // Forearms
  { id: 'wrist-curl', name: 'Wrist Curl', muscleId: 'forearm', description: 'Sit holding a barbell with your forearms resting on your thighs. Curl your wrists up.', difficulty: 'Beginner', equipment: 'Barbell', videoId: 'nRgxYX2Ve9w' },
  { id: 'reverse-wrist-curl', name: 'Reverse Wrist Curl', muscleId: 'forearm', description: 'Sit holding a barbell with an overhand grip, forearms on thighs. Extend your wrists upward.', difficulty: 'Beginner', equipment: 'Barbell', videoId: 'nRgxYX2Ve9w' },
  { id: 'farmers-walk', name: 'Farmers Walk', muscleId: 'forearm', description: 'Hold a heavy dumbbell or kettlebell in each hand and walk for a set distance or time.', difficulty: 'Beginner', equipment: 'Dumbbells or Kettlebells', videoId: 'op9kVnSso6Q' },
  { id: 'plate-pinch', name: 'Plate Pinch', muscleId: 'forearm', description: 'Pinch two weight plates together with your fingers and hold for as long as possible.', difficulty: 'Intermediate', equipment: 'Weight Plates', videoId: 'nRgxYX2Ve9w' },
  { id: 'wrist-roller', name: 'Wrist Roller', muscleId: 'forearm', description: 'Hold a wrist roller straight out in front of you. Roll the weight up by twisting your wrists, then roll it back down.', difficulty: 'Intermediate', equipment: 'Wrist Roller', videoId: 'nRgxYX2Ve9w' },
  { id: 'dead-hang', name: 'Dead Hang', muscleId: 'forearm', description: 'Hang from a pull-up bar for as long as possible to build grip strength.', difficulty: 'Beginner', equipment: 'Pull-up Bar', videoId: 'Pr1ieGZ5atk' },
  { id: 'behind-back-wrist-curl', name: 'Behind the Back Wrist Curl', muscleId: 'forearm', description: 'Stand holding a barbell behind your back. Curl your wrists upward.', difficulty: 'Intermediate', equipment: 'Barbell', videoId: 'nRgxYX2Ve9w' },

  // Abs
  { id: 'crunch', name: 'Crunch', muscleId: 'abs', description: 'Lie on your back with your knees bent. Curl your shoulders towards your pelvis.', difficulty: 'Beginner', equipment: 'Bodyweight', videoId: '9FGilxCbdz8' },
  { id: 'plank', name: 'Plank', muscleId: 'abs', description: 'Hold a push-up position, resting on your forearms instead of your hands. Keep your body in a straight line.', difficulty: 'Beginner', equipment: 'Bodyweight', videoId: 'pSHjTRCQxIw' },
  { id: 'hanging-leg-raise', name: 'Hanging Leg Raise', muscleId: 'abs', description: 'Hang from a pull-up bar. Keep your legs straight and raise them until they are parallel to the floor.', difficulty: 'Advanced', equipment: 'Pull-up Bar', videoId: 'Pr1ieGZ5atk' },
  { id: 'ab-wheel-rollout', name: 'Ab Wheel Rollout', muscleId: 'abs', description: 'Kneel on the floor holding an ab wheel. Roll the wheel forward until your body is fully extended, then roll back.', difficulty: 'Advanced', equipment: 'Ab Wheel', videoId: 'pSHjTRCQxIw' },
  { id: 'cable-crunch', name: 'Cable Crunch', muscleId: 'abs', description: 'Kneel below a high cable pulley holding a rope attachment. Crunch your torso downward, bringing your elbows towards your knees.', difficulty: 'Intermediate', equipment: 'Cable Machine', videoId: 'Pr1ieGZ5atk' },
  { id: 'bicycle-crunch', name: 'Bicycle Crunch', muscleId: 'abs', description: 'Lie on your back. Bring one knee towards your chest while twisting your opposite elbow to meet it. Alternate sides.', difficulty: 'Beginner', equipment: 'Bodyweight', videoId: '9FGilxCbdz8' },
  { id: 'v-ups', name: 'V-Ups', muscleId: 'abs', description: 'Lie flat on your back. Simultaneously raise your legs and torso, reaching your hands towards your toes to form a V shape.', difficulty: 'Intermediate', equipment: 'Bodyweight', videoId: 'Pr1ieGZ5atk' },

  // Obliques
  { id: 'russian-twist', name: 'Russian Twist', muscleId: 'obliques', description: 'Sit on the floor with your knees bent and feet slightly off the ground. Twist your torso from side to side.', difficulty: 'Beginner', equipment: 'Bodyweight or Medicine Ball', videoId: 'wkD8rjkodUI' },
  { id: 'woodchoppers', name: 'Cable Woodchoppers', muscleId: 'obliques', description: 'Stand perpendicular to a high cable pulley. Pull the handle diagonally downward across your body.', difficulty: 'Intermediate', equipment: 'Cable Machine', videoId: 'wkD8rjkodUI' },
  { id: 'side-plank', name: 'Side Plank', muscleId: 'obliques', description: 'Lie on your side and prop yourself up on one forearm. Keep your body in a straight line.', difficulty: 'Beginner', equipment: 'Bodyweight', videoId: 'pSHjTRCQxIw' },
  { id: 'heel-touches', name: 'Heel Touches', muscleId: 'obliques', description: 'Lie on your back with knees bent. Crunch up slightly and reach side to side to touch your heels.', difficulty: 'Beginner', equipment: 'Bodyweight', videoId: 'wkD8rjkodUI' },
  { id: 'spiderman-plank', name: 'Spiderman Plank', muscleId: 'obliques', description: 'In a plank position, bring one knee up towards your elbow on the same side. Alternate sides.', difficulty: 'Intermediate', equipment: 'Bodyweight', videoId: 'pSHjTRCQxIw' },
  { id: 'decline-oblique-crunch', name: 'Decline Oblique Crunch', muscleId: 'obliques', description: 'Sit on a decline bench. Crunch up while twisting your torso to one side.', difficulty: 'Intermediate', equipment: 'Decline Bench', videoId: 'wkD8rjkodUI' },
  { id: 'side-bend', name: 'Dumbbell Side Bend', muscleId: 'obliques', description: 'Stand holding a dumbbell in one hand. Bend your torso to the side with the weight, then return to upright.', difficulty: 'Beginner', equipment: 'Dumbbell', videoId: 'wkD8rjkodUI' },

  // Quadriceps
  { id: 'squat', name: 'Barbell Squat', muscleId: 'quadriceps', description: 'Stand with the bar on your upper back. Squat down by bending your knees and hips. Stand back up.', difficulty: 'Intermediate', equipment: 'Barbell, Squat Rack', videoId: 'gcNh17Ckjgg' },
  { id: 'leg-extension', name: 'Leg Extension', muscleId: 'quadriceps', description: 'Sit on the machine with your legs under the pad. Extend your legs until they are straight.', difficulty: 'Beginner', equipment: 'Machine', videoId: 'YyvSfVjQeL0' },
  { id: 'leg-press', name: 'Leg Press', muscleId: 'quadriceps', description: 'Sit on the leg press machine. Unrack the sled and lower it by bending your knees, then press it back up.', difficulty: 'Beginner', equipment: 'Leg Press Machine', videoId: 'gcNh17Ckjgg' },
  { id: 'bulgarian-split-squat', name: 'Bulgarian Split Squat', muscleId: 'quadriceps', description: 'Stand a few feet in front of a bench. Rest one foot on the bench behind you and squat down with your front leg.', difficulty: 'Intermediate', equipment: 'Dumbbells, Bench', videoId: '2C-uNgKwPLE' },
  { id: 'front-squat', name: 'Front Squat', muscleId: 'quadriceps', description: 'Hold a barbell across the front of your shoulders. Squat down, keeping your torso upright.', difficulty: 'Advanced', equipment: 'Barbell, Squat Rack', videoId: 'uYumuL_G_V0' },
  { id: 'goblet-squat', name: 'Goblet Squat', muscleId: 'quadriceps', description: 'Hold a dumbbell or kettlebell vertically against your chest. Squat down, keeping your chest up.', difficulty: 'Beginner', equipment: 'Dumbbell or Kettlebell', videoId: 'uYumuL_G_V0' },
  { id: 'lunges', name: 'Walking Lunges', muscleId: 'quadriceps', description: 'Step forward with one leg and lower your hips until both knees are bent at a 90-degree angle. Push off and step forward with the other leg.', difficulty: 'Beginner', equipment: 'Dumbbells', videoId: 'L8fvypPrzzs' },

  // Calves
  { id: 'calf-raise', name: 'Standing Calf Raise', muscleId: 'calves', description: 'Stand on the edge of a step. Raise your heels as high as possible. Lower them back down below the step.', difficulty: 'Beginner', equipment: 'Bodyweight or Machine', videoId: '-M4-G8p8fmc' },
  { id: 'seated-calf-raise', name: 'Seated Calf Raise', muscleId: 'calves', description: 'Sit on a calf raise machine with pads over your knees. Raise your heels to lift the weight.', difficulty: 'Beginner', equipment: 'Seated Calf Machine', videoId: 'JbyjNymZOt0' },
  { id: 'donkey-calf-raise', name: 'Donkey Calf Raise', muscleId: 'calves', description: 'Bend over at the hips with your hands on a support. Have a partner sit on your lower back or use a machine, and perform calf raises.', difficulty: 'Intermediate', equipment: 'Machine or Partner', videoId: 'JbyjNymZOt0' },
  { id: 'leg-press-calf-raise', name: 'Leg Press Calf Raise', muscleId: 'calves', description: 'Sit on a leg press machine. Place only the balls of your feet on the platform and press the weight using your calves.', difficulty: 'Beginner', equipment: 'Leg Press Machine', videoId: 'JbyjNymZOt0' },
  { id: 'single-leg-calf-raise', name: 'Single-Leg Calf Raise', muscleId: 'calves', description: 'Stand on one foot on the edge of a step. Perform a calf raise while holding a dumbbell in one hand for balance.', difficulty: 'Intermediate', equipment: 'Dumbbell, Step', videoId: '-M4-G8p8fmc' },
  { id: 'jump-rope', name: 'Jump Rope', muscleId: 'calves', description: 'Jump rope continuously, staying on the balls of your feet to engage the calves.', difficulty: 'Beginner', equipment: 'Jump Rope', videoId: 'u3zgHI8QnqE' },
  { id: 'box-jumps', name: 'Box Jumps', muscleId: 'calves', description: 'Stand in front of a sturdy box. Jump up onto the box, landing softly on both feet. Step back down.', difficulty: 'Intermediate', equipment: 'Plyo Box', videoId: '52r_Ul5k03g' },

  // Trapezius
  { id: 'shrug', name: 'Dumbbell Shrug', muscleId: 'trapezius', description: 'Stand holding a dumbbell in each hand. Shrug your shoulders straight up. Lower them back down.', difficulty: 'Beginner', equipment: 'Dumbbells', videoId: 'cJRVVxmytaM' },
  { id: 'barbell-shrug', name: 'Barbell Shrug', muscleId: 'trapezius', description: 'Stand holding a barbell in front of your thighs. Shrug your shoulders straight up towards your ears.', difficulty: 'Beginner', equipment: 'Barbell', videoId: 'cJRVVxmytaM' },
  { id: 'face-pulls', name: 'Face Pulls', muscleId: 'trapezius', description: 'Attach a rope to a high cable pulley. Pull the rope towards your face, separating your hands as they get closer.', difficulty: 'Beginner', equipment: 'Cable Machine', videoId: 'rep-qVOkqgk' },
  { id: 'rack-pulls', name: 'Rack Pulls', muscleId: 'trapezius', description: 'Set a barbell on safety pins just above knee height. Perform the top half of a deadlift.', difficulty: 'Intermediate', equipment: 'Barbell, Power Rack', videoId: 'op9kVnSso6Q' },
  { id: 'cable-shrug', name: 'Cable Shrug', muscleId: 'trapezius', description: 'Stand facing a low cable pulley with a straight bar. Shrug your shoulders upward.', difficulty: 'Beginner', equipment: 'Cable Machine', videoId: 'cJRVVxmytaM' },
  { id: 'snatch-grip-shrug', name: 'Snatch Grip Shrug', muscleId: 'trapezius', description: 'Hold a barbell with a very wide grip. Shrug your shoulders upward.', difficulty: 'Intermediate', equipment: 'Barbell', videoId: 'cJRVVxmytaM' },
  { id: 'upright-row-trap', name: 'Wide-Grip Upright Row', muscleId: 'trapezius', description: 'Hold a barbell with a wide grip and pull it up towards your chest, focusing on the traps.', difficulty: 'Intermediate', equipment: 'Barbell', videoId: 'amCU-ziHITM' },

  // Upper Back
  { id: 'pull-up', name: 'Pull Up', muscleId: 'upper-back', description: 'Hang from a bar with an overhand grip. Pull yourself up until your chin is over the bar.', difficulty: 'Intermediate', equipment: 'Pull-up Bar', videoId: 'CAwf7n6Luuc' },
  { id: 'barbell-row', name: 'Barbell Row', muscleId: 'upper-back', description: 'Bend over with a barbell in your hands. Pull the bar up to your stomach.', difficulty: 'Intermediate', equipment: 'Barbell', videoId: '9efgcAjQe7E' },
  { id: 'lat-pulldown', name: 'Lat Pulldown', muscleId: 'upper-back', description: 'Sit at a lat pulldown machine. Pull the wide bar down to your upper chest.', difficulty: 'Beginner', equipment: 'Cable Machine', videoId: 'CAwf7n6Luuc' },
  { id: 'seated-cable-row', name: 'Seated Cable Row', muscleId: 'upper-back', description: 'Sit at a cable row machine. Pull the handle towards your stomach, squeezing your shoulder blades together.', difficulty: 'Beginner', equipment: 'Cable Machine', videoId: 'GZbfZ033f74' },
  { id: 't-bar-row', name: 'T-Bar Row', muscleId: 'upper-back', description: 'Straddle a T-bar machine or landmine setup. Pull the weight up towards your chest.', difficulty: 'Intermediate', equipment: 'T-Bar Machine or Barbell', videoId: 'j3Igk5nyZE4' },
  { id: 'dumbbell-row', name: 'Single-Arm Dumbbell Row', muscleId: 'upper-back', description: 'Place one knee and hand on a bench. Pull a dumbbell up to your side with the other hand.', difficulty: 'Beginner', equipment: 'Dumbbell, Bench', videoId: 'pYcpY20QaE8' },
  { id: 'straight-arm-pulldown', name: 'Straight Arm Pulldown', muscleId: 'upper-back', description: 'Stand facing a high cable pulley. Keeping your arms straight, pull the bar down to your thighs.', difficulty: 'Beginner', equipment: 'Cable Machine', videoId: 'CAwf7n6Luuc' },

  // Lower Back
  { id: 'deadlift', name: 'Deadlift', muscleId: 'lower-back', description: 'Stand with the bar over your mid-foot. Bend down and grab the bar. Stand up with the weight.', difficulty: 'Advanced', equipment: 'Barbell', videoId: 'op9kVnSso6Q' },
  { id: 'hyperextension', name: 'Back Extension', muscleId: 'lower-back', description: 'Position yourself on a back extension machine. Lower your torso, then raise it back up until your body is in a straight line.', difficulty: 'Beginner', equipment: 'Back Extension Machine', videoId: 'ph3pddpKzzw' },
  { id: 'good-mornings', name: 'Good Mornings', muscleId: 'lower-back', description: 'Stand with a barbell on your upper back. Hinge at the hips, keeping your back straight, until your torso is nearly parallel to the floor. Stand back up.', difficulty: 'Intermediate', equipment: 'Barbell', videoId: 'JCXUYuzwNrM' },
  { id: 'superman', name: 'Superman', muscleId: 'lower-back', description: 'Lie face down on the floor. Simultaneously raise your arms, chest, and legs off the floor. Hold briefly, then lower.', difficulty: 'Beginner', equipment: 'Bodyweight', videoId: 'z6PJMT2y8GQ' },
  { id: 'bird-dog', name: 'Bird Dog', muscleId: 'lower-back', description: 'Start on your hands and knees. Extend one arm forward and the opposite leg backward. Hold, then switch sides.', difficulty: 'Beginner', equipment: 'Bodyweight', videoId: 'wiFNA3sqjCA' },
  { id: 'reverse-hyperextension', name: 'Reverse Hyperextension', muscleId: 'lower-back', description: 'Lie face down on a bench or machine with your legs hanging off. Raise your legs until they are in line with your body.', difficulty: 'Intermediate', equipment: 'Reverse Hyper Machine or Bench', videoId: 'ph3pddpKzzw' },
  { id: 'deficit-deadlift', name: 'Deficit Deadlift', muscleId: 'lower-back', description: 'Perform a standard deadlift while standing on a weight plate or low platform to increase the range of motion.', difficulty: 'Advanced', equipment: 'Barbell, Platform', videoId: 'op9kVnSso6Q' },

  // Back Deltoids
  { id: 'rear-delt-fly', name: 'Rear Delt Fly', muscleId: 'back-deltoids', description: 'Bend over with dumbbells. Raise your arms out to the sides to target the rear delts.', difficulty: 'Beginner', equipment: 'Dumbbells', videoId: 'rep-qVOkqgk' },
  { id: 'reverse-pec-deck', name: 'Reverse Pec Deck', muscleId: 'back-deltoids', description: 'Sit facing the pad on a pec deck machine. Pull the handles backward, squeezing your rear delts.', difficulty: 'Beginner', equipment: 'Pec Deck Machine', videoId: 'rep-qVOkqgk' },
  { id: 'cable-rear-delt-pull', name: 'Cable Rear Delt Pull', muscleId: 'back-deltoids', description: 'Stand between two high cable pulleys. Grab the left cable with your right hand and right cable with your left hand. Pull them across your body.', difficulty: 'Intermediate', equipment: 'Cable Machine', videoId: 'rep-qVOkqgk' },
  { id: 'incline-rear-delt-raise', name: 'Incline Rear Delt Raise', muscleId: 'back-deltoids', description: 'Lie face down on an incline bench holding dumbbells. Raise your arms out to the sides.', difficulty: 'Intermediate', equipment: 'Dumbbells, Incline Bench', videoId: 'rep-qVOkqgk' },
  { id: 'band-pull-aparts', name: 'Band Pull-Aparts', muscleId: 'back-deltoids', description: 'Hold a resistance band in front of you with straight arms. Pull the band apart until it touches your chest.', difficulty: 'Beginner', equipment: 'Resistance Band', videoId: 'rep-qVOkqgk' },
  { id: 'bent-over-barbell-rear-delt-row', name: 'Barbell Rear Delt Row', muscleId: 'back-deltoids', description: 'Bend over with a barbell, using a wide grip. Pull the bar towards your upper chest, flaring your elbows out.', difficulty: 'Intermediate', equipment: 'Barbell', videoId: '9efgcAjQe7E' },
  { id: 'seated-dumbbell-rear-delt-fly', name: 'Seated Rear Delt Fly', muscleId: 'back-deltoids', description: 'Sit on the edge of a bench, lean forward over your knees, and raise dumbbells out to the sides.', difficulty: 'Beginner', equipment: 'Dumbbells, Bench', videoId: 'rep-qVOkqgk' },

  // Triceps
  { id: 'tricep-pushdown', name: 'Tricep Pushdown', muscleId: 'triceps', description: 'Attach a rope or bar to a high pulley. Push the attachment down until your arms are straight.', difficulty: 'Beginner', equipment: 'Cable Machine', videoId: '2-LAMcpzODU' },
  { id: 'skullcrusher', name: 'Skullcrusher', muscleId: 'triceps', description: 'Lie on a bench holding an EZ bar. Lower the bar to your forehead by bending your elbows. Extend your arms back up.', difficulty: 'Intermediate', equipment: 'EZ Bar, Bench', videoId: 'd_KZxkY_0cM' },
  { id: 'close-grip-bench-press', name: 'Close-Grip Bench Press', muscleId: 'triceps', description: 'Lie on a flat bench. Grip the barbell with hands shoulder-width apart. Lower to your chest and press up.', difficulty: 'Intermediate', equipment: 'Barbell, Bench', videoId: 'nEF0bv2FW94' },
  { id: 'overhead-tricep-extension', name: 'Overhead Tricep Extension', muscleId: 'triceps', description: 'Hold a dumbbell or cable rope behind your head with both hands. Extend your arms straight up.', difficulty: 'Beginner', equipment: 'Dumbbell or Cable', videoId: 'nRiJVZDpdL0' },
  { id: 'tricep-dips', name: 'Tricep Dips', muscleId: 'triceps', description: 'Using parallel bars or a bench, lower your body by bending your elbows, keeping your torso upright. Push back up.', difficulty: 'Intermediate', equipment: 'Dip Station or Bench', videoId: '2z8JmcrW-As' },
  { id: 'dumbbell-kickbacks', name: 'Dumbbell Kickbacks', muscleId: 'triceps', description: 'Bend over, keeping your upper arm parallel to the floor. Extend your forearm backward until your arm is straight.', difficulty: 'Beginner', equipment: 'Dumbbell', videoId: '6SS6K3lAwZ8' },
  { id: 'diamond-push-ups', name: 'Diamond Push-Ups', muscleId: 'triceps', description: 'Perform a push-up with your hands close together under your chest, forming a diamond shape with your thumbs and index fingers.', difficulty: 'Intermediate', equipment: 'Bodyweight', videoId: 'J0DnG1_S92I' },

  // Glutes
  { id: 'hip-thrust', name: 'Barbell Hip Thrust', muscleId: 'gluteal', description: 'Sit on the floor with your upper back against a bench and a barbell over your hips. Thrust your hips up until your body forms a straight line.', difficulty: 'Intermediate', equipment: 'Barbell, Bench', videoId: 'SEdqd1n0cvg' },
  { id: 'glute-bridge', name: 'Glute Bridge', muscleId: 'gluteal', description: 'Lie on your back with knees bent and feet flat on the floor. Squeeze your glutes and lift your hips off the floor.', difficulty: 'Beginner', equipment: 'Bodyweight', videoId: 'SEdqd1n0cvg' },
  { id: 'cable-pull-through', name: 'Cable Pull-Through', muscleId: 'gluteal', description: 'Stand facing away from a low cable pulley with a rope attachment between your legs. Hinge forward, then thrust your hips forward to stand up.', difficulty: 'Intermediate', equipment: 'Cable Machine', videoId: 'SEdqd1n0cvg' },
  { id: 'step-ups', name: 'Step-Ups', muscleId: 'gluteal', description: 'Stand in front of a bench or box. Step up onto it with one leg, driving through the heel to engage the glutes.', difficulty: 'Beginner', equipment: 'Dumbbells, Bench/Box', videoId: '2C-uNgKwPLE' },
  { id: 'donkey-kicks', name: 'Donkey Kicks', muscleId: 'gluteal', description: 'Start on your hands and knees. Keeping your knee bent, kick one leg up towards the ceiling, squeezing the glute.', difficulty: 'Beginner', equipment: 'Bodyweight', videoId: 'SEdqd1n0cvg' },
  { id: 'kettlebell-swings', name: 'Kettlebell Swings', muscleId: 'gluteal', description: 'Stand with feet shoulder-width apart. Hinge at the hips to swing the kettlebell back between your legs, then thrust your hips forward to swing it up.', difficulty: 'Intermediate', equipment: 'Kettlebell', videoId: 'YSxHifyI6s8' },
  { id: 'curtsy-lunges', name: 'Curtsy Lunges', muscleId: 'gluteal', description: 'Step one leg behind and across the other, lowering your hips until both knees are bent at a 90-degree angle.', difficulty: 'Beginner', equipment: 'Bodyweight or Dumbbells', videoId: 'L8fvypPrzzs' },

  // Hamstrings
  { id: 'romanian-deadlift', name: 'Romanian Deadlift', muscleId: 'hamstring', description: 'Stand holding a barbell. Hinge at your hips and lower the bar down your legs, keeping your back straight. Stand back up.', difficulty: 'Intermediate', equipment: 'Barbell', videoId: 'JCXUYuzwNrM' },
  { id: 'leg-curl', name: 'Lying Leg Curl', muscleId: 'hamstring', description: 'Lie face down on the machine. Curl your legs up towards your glutes. Lower them back down.', difficulty: 'Beginner', equipment: 'Machine', videoId: 'F488k67BTNo' },
  { id: 'seated-leg-curl', name: 'Seated Leg Curl', muscleId: 'hamstring', description: 'Sit on the leg curl machine. Push the lever down by bending your knees.', difficulty: 'Beginner', equipment: 'Machine', videoId: 'F488k67BTNo' },
  { id: 'glute-ham-raise', name: 'Glute-Ham Raise', muscleId: 'hamstring', description: 'Position yourself on a GHR machine. Lower your torso forward, then use your hamstrings to pull yourself back up to the starting position.', difficulty: 'Advanced', equipment: 'GHR Machine', videoId: 'F488k67BTNo' },
  { id: 'stiff-legged-deadlift', name: 'Stiff-Legged Deadlift', muscleId: 'hamstring', description: 'Similar to the RDL, but keep your legs straighter (though not locked) to place more emphasis on the hamstrings.', difficulty: 'Intermediate', equipment: 'Barbell', videoId: 'JCXUYuzwNrM' },
  { id: 'swiss-ball-leg-curl', name: 'Swiss Ball Leg Curl', muscleId: 'hamstring', description: 'Lie on your back with your heels on a Swiss ball. Lift your hips and curl the ball towards your glutes.', difficulty: 'Beginner', equipment: 'Swiss Ball', videoId: 'F488k67BTNo' },
  { id: 'nordic-hamstring-curl', name: 'Nordic Hamstring Curl', muscleId: 'hamstring', description: 'Kneel on the floor with someone holding your ankles. Slowly lower your torso forward to the floor, using your hamstrings to control the descent.', difficulty: 'Advanced', equipment: 'Bodyweight (Partner)', videoId: 'F488k67BTNo' },
];
