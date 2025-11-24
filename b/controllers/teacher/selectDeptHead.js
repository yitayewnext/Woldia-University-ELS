

export const selectdeptH =async(req, res) => {
    try{
    const selectedOption = req.body.selectedOption;
  
    // Submit the form data to the server
  
    // Navigate to a different page based on the selected option
    if (selectedOption === 'cs') {
      res.send({ url: '/head/cs' });
    } else if (selectedOption === 'it') {
      res.send({ url: '/head/it' });
      } else {
      res.status(400).send('Invalid option');
    }}
    catch (err){
      console.log(err);
      return res.status(400).send("Error. Try again.");
    }
  };