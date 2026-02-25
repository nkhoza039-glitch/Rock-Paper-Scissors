const gameContainer = document.querySelector(".container"),
  userResult = document.querySelector(".user_result img"),
  cpuResult = document.querySelector(".cpu_result img"),
  result = document.querySelector(".result"),
  optionImages = document.querySelectorAll(".option_image");

optionImages.forEach((image, index) => {
  image.addEventListener("click", (e) => {
    image.classList.add("active");

    // Set initial images to 'rock' for the shaking animation
    userResult.src = cpuResult.src = "rock-paper-scissor-game-images/images/rock.png";
    result.textContent = "Wait...";

    optionImages.forEach((image2, index2) => {
      // Remove 'active' class from non-clicked options
      index !== index2 && image2.classList.remove("active");
    });

    gameContainer.classList.add("start");

    // This timer handles the delay for the animation before showing the result
    setTimeout(() => {
      gameContainer.classList.remove("start");

      // UPDATED: Use 'image' instead of 'e.target' to prevent the "Wait..." hang
      let imageSrc = image.querySelector("img").src;
      userResult.src = imageSrc;

      // Generate a random choice for the CPU
      let randomNumber = Math.floor(Math.random() * 3);
      let cpuImages = [
        "rock-paper-scissor-game-images/images/rock.png", 
        "rock-paper-scissor-game-images/images/paper.png", 
        "rock-paper-scissor-game-images/images/scissors.png"
      ];
      cpuResult.src = cpuImages[randomNumber];

      // Assign letters to choices for comparison logic
      let cpuValue = ["R", "P", "S"][randomNumber];
      let userValue = ["R", "P", "S"][index];

      // Define all possible winning/losing combinations
      let outcomes = {
        RR: "Match Draw",
        RP: "Cpu",
        RS: "User",
        PP: "Match Draw",
        PR: "User",
        PS: "Cpu",
        SS: "Match Draw",
        SR: "Cpu",
        SP: "User",
      };

      // Determine the outcome based on user and cpu values
      let outcomeValue = outcomes[userValue + cpuValue];

      // Display the final result text
      result.textContent = userValue === cpuValue ? "Match Draw" : `${outcomeValue} Won!!`;
      
    }, 2500); // 2.5 second delay matching the animation length
  });
});