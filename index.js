let readline = require("readline");

let rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const line = (char) => {
  if (!char) {
    char = "─";
    return char.repeat(50);
  } else {
    return char.repeat(50);
  }
};

console.log(`\n${line("═")}`);
console.log("        STUDENT DAILY LIFE ASSISTANT");
console.log(`\n${line("═")}`);
console.log("Welcome! Let's plan your day.");

rl.question("What is your name? ", function (name) {
  rl.question("How old are you? ", function (rawAge) {
    let age = parseInt(rawAge);

    rl.question(
      "What is your current mood? (happy / tired / stressed) ",
      function (mood) {
        console.log(
          "Hey " +
            name +
            "! You are " +
            age +
            " years old and feeling " +
            mood +
            " today."
        );

        console.log("");
        console.log(`\n${line()}`);
        console.log("Daily Time Breakdown");
        console.log(`\n${line()}`);
        console.log("");

        rl.question(
          "How many hours did you study today? ",
          function (studiedRaw) {
            let hoursStudied = parseFloat(studiedRaw);

            rl.question(
              "How many hours did you use your phone? ",
              function (phoneRaw) {
                let hoursPhone = parseFloat(phoneRaw);

                rl.question(
                  "How many hours did you sleep last night? ",
                  function (sleepRaw) {
                    let hoursSlept = parseFloat(sleepRaw);

                    let totalHours = 24;
                    let freeTime =
                      totalHours - hoursStudied - hoursPhone - hoursSlept;

                    console.log("");
                    console.log("Total hours in a day : " + totalHours);
                    console.log(
                      "Studied              : " + hoursStudied + " hrs"
                    );
                    console.log(
                      "Phone                : " + hoursPhone + " hrs"
                    );
                    console.log(
                      "Slept                : " + hoursSlept + " hrs"
                    );
                    console.log("Free time left       : " + freeTime + " hrs");

                    console.log("");
                    console.log(`\n${line()}`);
                    console.log("Habit Check (true / false)");
                    console.log(`\n${line()}`);
                    console.log("");

                    let studiedEnough = hoursStudied >= 2;
                    let tooMuchPhone = hoursPhone > 5;
                    let enoughSleep = hoursSlept >= 7;
                    let freeTimeLeft = freeTime > 0;

                    console.log("Studied at least 2 hours?   " + studiedEnough);
                    console.log("Used phone more than 5 hrs? " + tooMuchPhone);
                    console.log("Got at least 7 hrs sleep?   " + enoughSleep);
                    console.log("Has free time remaining?    " + freeTimeLeft);

                    console.log("");
                    console.log(`\n${line()}`);
                    console.log("Advice for You");
                    console.log(`\n${line()}`);
                    console.log("");

                    if (freeTime < 0) {
                      console.log(
                        "WARNING: Your day is overbooked! That is over 24 hours!"
                      );
                    } else if (freeTime < 2) {
                      console.log(
                        "You have very little free time - try to rest."
                      );
                    } else {
                      console.log(
                        "You have a reasonable amount of free time today."
                      );
                    }

                    if (studiedEnough == true) {
                      console.log(
                        "Great job studying! Keep that momentum going."
                      );
                    } else {
                      console.log(
                        "You studied less than 2 hours - try to squeeze in more."
                      );
                    }

                    if (tooMuchPhone == true) {
                      console.log(
                        "You spent a lot of time on your phone - consider a limit."
                      );
                    } else {
                      console.log("Your phone usage seems reasonable.");
                    }

                    console.log("");
                    console.log(`\n${line()}`);
                    console.log("Mood + Study Combined Advice");
                    console.log(`\n${line()}`);
                    console.log("");

                    if (mood == "happy") {
                      if (studiedEnough == true) {
                        console.log(
                          "You are happy AND productive - excellent day!"
                        );
                      } else {
                        console.log(
                          "You are happy - use that energy to hit the books!"
                        );
                      }
                    } else if (mood == "tired") {
                      if (enoughSleep == true) {
                        console.log(
                          "You slept enough but still feel tired - take a short break."
                        );
                      } else {
                        console.log(
                          "You are tired and under-slept - prioritise rest tonight."
                        );
                      }
                    } else if (mood == "stressed") {
                      if (tooMuchPhone == true) {
                        console.log(
                          "Stress + too much phone is a bad combo - try a walk instead."
                        );
                      } else {
                        console.log(
                          "Feeling stressed? Take 5 deep breaths and plan your next task."
                        );
                      }
                    } else {
                      console.log(
                        "Feeling " +
                          mood +
                          "? Do something that recharges you today."
                      );
                    }

                    console.log("");
                    console.log(`\n${line()}`);
                    console.log("To-Do Planner");
                    console.log(`\n${line()}`);
                    console.log("");

                    let tasks = [];

                    rl.question("Enter task 1: ", function (task1) {
                      tasks.push(task1);

                      rl.question("Enter task 2: ", function (task2) {
                        tasks.push(task2);

                        rl.question("Enter task 3: ", function (task3) {
                          tasks.push(task3);

                          console.log("");
                          console.log("Your tasks for today:");

                          for (let i = 0; i < tasks.length; i++) {
                            console.log("  " + (i + 1) + ". " + tasks[i]);
                          }

                          console.log("");
                          console.log(`\n${line((char = "═"))}`);
                          console.log("YOUR DAILY SUMMARY");
                          console.log(`\n${line((char = "═"))}`);
                          console.log("");

                          let summary = [
                            "Name          : " + name,
                            "Age           : " + age,
                            "Mood          : " + mood,
                            "Studied       : " + hoursStudied + " hrs",
                            "Phone time    : " + hoursPhone + " hrs",
                            "Sleep         : " + hoursSlept + " hrs",
                            "Free time     : " + freeTime + " hrs",
                            "Studied well  : " + studiedEnough,
                            "Enough sleep  : " + enoughSleep,
                          ];

                          for (let j = 0; j < summary.length; j++) {
                            console.log("  " + summary[j]);
                          }

                          console.log("");
                          console.log("Tasks to complete:");

                          for (let k = 0; k < tasks.length; k++) {
                            console.log("  [ ] " + tasks[k]);
                          }

                          console.log("");
                          console.log(`\n${line((char = "═"))}`);
                          console.log(
                            "Good luck today, " + name + "! You've got this."
                          );
                          console.log(`\n${line((char = "═"))}`);
                          console.log("");

                          rl.close();
                        });
                      });
                    });
                  }
                );
              }
            );
          }
        );
      }
    );
  });
});
