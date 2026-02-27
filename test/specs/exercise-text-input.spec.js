describe('exercise - working with text input field', async () => {
  it('should validate the entered country name', async () => {
    await $('~Views').click();
    await $('~Auto Complete').click();
    await $('android=new UiSelector().text("1. Screen Top")').click();

    const inputField = $('id:io.appium.android.apis:id/edit');
    await inputField.setValue("colombia");
    await expect(inputField).toHaveAttr('text',"colombia")
  });
});