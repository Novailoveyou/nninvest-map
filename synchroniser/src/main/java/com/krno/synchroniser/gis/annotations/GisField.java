package com.krno.synchroniser.gis.annotations;

import java.lang.annotation.*;

@Repeatable(GisFields.class)
@Retention(RetentionPolicy.RUNTIME)
@Target(ElementType.FIELD)
public @interface GisField {
    String name();
    String title() default "";
    String merked() default "false";
    String format() default "none";
    String dictionary() default "";
}
