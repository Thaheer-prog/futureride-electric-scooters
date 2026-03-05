import Map "mo:core/Map";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Text "mo:core/Text";

actor {
  type ContactForm = {
    name : Text;
    email : Text;
    address : Text;
  };

  module ContactForm {
    public func compare(form1 : ContactForm, form2 : ContactForm) : Order.Order {
      Text.compare(form1.email, form2.email);
    };
  };

  let submissions = Map.empty<Text, ContactForm>();

  // Submit contact form
  public shared ({ caller }) func submitContactForm(name : Text, email : Text, address : Text) : async () {
    if (submissions.containsKey(email)) {
      Runtime.trap("A submission with this email already exists. Contact form not created. ");
    };
    let form : ContactForm = {
      name;
      email;
      address;
    };
    submissions.add(email, form);
  };

  // Retrieve single contact form
  public query ({ caller }) func getContactForm(email : Text) : async ContactForm {
    switch (submissions.get(email)) {
      case (null) { Runtime.trap("Contact form for this email does not exist") };
      case (?form) { form };
    };
  };

  // Retrieve all forms
  public query ({ caller }) func getAllContactForms() : async [ContactForm] {
    submissions.values().toArray().sort();
  };
};
