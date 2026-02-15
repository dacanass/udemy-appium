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

  it('should fing elements by xpath', async () => {
    const alertDialogs = $('//android.widget.TextView[@content-desc="Alert Dialogs"]');
    const listDialog = $("//android.widget.Button[@resource-id='io.appium.android.apis:id/select_button']");
    const command = $('//android.widget.TextView[@text="Command two"]')
    const text = $('//android.widget.TextView')

    await alertDialogs.click();
    await listDialog.click();
    await command.click()
    await expect(text).toHaveText('You selected: 1 , Command two')
    
  });
});
