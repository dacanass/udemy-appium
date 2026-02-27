describe('open App section', async () => {
  it("should find element by accessibility ID ", async () => {
    await $('~App').click()
    await expect($('~Action Bar')).toBeExisting()
  });

  it('should find element by class name', async () => {
    const element = await $('.android.widget.TextView');
    console.log(await element.getText());
    
    // await expect(await element.getText()).toEqual("API Demos") 
    await expect(element).toHaveText("API Demos")
  });

  it.skip('should find elements by xpath', async () => {
    const alertDialogs = $('//android.widget.TextView[@content-desc="Alert Dialogs"]');
    const listDialog = $("//android.widget.Button[@resource-id='io.appium.android.apis:id/select_button']");
    const command = $('//android.widget.TextView[@text="Command two"]')
    const text = $('//android.widget.TextView')

    await alertDialogs.click();
    await listDialog.click();
    await command.click()
    await expect(text).toHaveText('You selected: 1 , Command two')
  });

  //
  it('should find elements by UIAutomator', async () => {
    await $('android=new UiSelector().textContains("Alert")').click()
  });

  it.only('should find multiple elements', async () => {
    const expectedList = ['API Demos',"Access'ibility",'Accessibility','Animation','App','Content','Graphics','Media','NFC','OS','Preference','Text','Views'];
    const actualList = [];
    
    //find multiple elements
    const textList = await $$('android.widget.TextView')

    //loop through them
    for(const element of textList){
      actualList.push(await element.getText())
    }
    console.log(actualList);
    
    //asser the list
    await expect(actualList).toEqual(expectedList);

  });
});
